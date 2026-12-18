# Waffo Pancake 报告购买配置指南

用户完成 12 道题后，可在结果页以 5.99 美元一次性购买报告，无需注册账号。Next.js 服务端验证 Waffo 的 `order.completed` 付款通知后，通过专用 Cloudflare Worker 将订单和报告保存到 D1。Resend 发送可跨设备打开的私密报告链接。

## 1. 创建 D1 数据库并部署订单 Worker

使用 Node.js 22 或更新版本，在仓库根目录运行以下命令。Next.js 可继续部署在原平台，单独部署此 Worker 即可。

```bash
cd cloudflare/report-orders
npx wrangler login
npx wrangler d1 create attachment-styles-orders-test
```

把命令返回的数据库 ID 填入 [wrangler.toml](../cloudflare/report-orders/wrangler.toml) 的 `database_id`，保留 `DB` 绑定名。应用迁移脚本并部署 Worker。

```bash
npx wrangler d1 migrations apply attachment-styles-orders-test --remote
npx wrangler deploy
openssl rand -hex 32
npx wrangler secret put REPORT_D1_API_SECRET
```

将生成的随机值输入 Wrangler 的密钥提示，并保存相同的值供 Next.js 使用。记下部署命令返回的 Worker HTTPS 地址。Worker 只接受带密钥的服务端订单请求。

## 2. 配置 Next.js 和交付服务

本地测试使用仓库根目录的 `.env.local`。部署时在托管平台配置相同的变量，参见 [环境变量模板](../.env.example)。

| 配置 | 填写方式 |
| --- | --- |
| `REPORT_D1_WORKER_URL` | 填写 Worker 的 HTTPS 根地址，例如 `https://attachment-styles-orders-test.<子域>.workers.dev`。 |
| `REPORT_D1_API_SECRET` | 填写上一步设置的 Worker 密钥。此变量仅供服务端使用。 |
| `REPORT_ACCESS_SECRET`、`REPORT_CRON_SECRET` | 分别运行一次 `openssl rand -hex 32`，为两者生成不同的密钥。已有报告时沿用原访问密钥，避免邮件链接和浏览器访问凭据失效。 |
| `WAFFO_ENV`、`WAFFO_PRIVATE_KEY`、商户和商品 ID | 设置 `WAFFO_ENV=test`，使用新签发的测试私钥和模板中的测试店铺及商品 ID。该商品的后台价格为 5.99 美元，税务类别为 SaaS。本站每次结账设置 5.99 美元，税务类别为 Digital Goods。 |
| `DEEPSEEK_API_KEY`、`REPORT_RESEND_API_KEY`、`REPORT_FROM_EMAIL` | 配置报告生成与邮件发送。发件地址应使用 Resend 已验证的域名。关闭点击追踪，使报告链接直接指向本站。 |
| `NEXT_PUBLIC_BASE_URL` | 填写测试网站公开可访问的 HTTPS 根地址，用于付款回跳和报告链接。 |

如果之前配置过 Supabase，旧的 `REPORT_SUPABASE_URL` 和 `REPORT_SUPABASE_SERVICE_ROLE_KEY` 可以从 Next.js 环境中移除。修改变量后重启本地服务，或重新部署网站。

## 3. 配置付款通知并联调

1. 在 Waffo 测试环境添加 `<网站地址>/api/webhooks/waffo`，订阅 `order.completed`。付款通知发送到 Next.js 网站。
2. 每分钟向 `<网站地址>/api/internal/report-delivery` 发送一次 HTTPS POST，请求头带上 `Authorization: Bearer <REPORT_CRON_SECRET>`。该任务会重试未完成的报告交付。在托管平台上为付款通知和交付路由配置最长 120 秒的运行时间。
3. 完成免费测验，填写测试邮箱并使用 Waffo 沙箱卡付款。确认支付返回页、交付邮件和跨设备打开报告都能正常工作。再测试一次拒付，并确认报告没有解锁。

如需在本机同时运行 Worker 和 Next.js，在 Worker 目录使用 `npx wrangler d1 migrations apply attachment-styles-orders-test --local` 初始化本地库，在同一目录的 `.dev.vars` 中设置 `REPORT_D1_API_SECRET`，运行 `npx wrangler dev`，然后将 Next.js 的 `REPORT_D1_WORKER_URL` 指向 Wrangler 显示的本地地址。验证 Waffo 回调时仍需让测试网站具有公开的 HTTPS 地址。

如果结账返回 503，查看 Next.js 的 `[waffo:checkout]` 日志。若失败阶段为 `order-storage`，检查已部署 Worker 的 D1 绑定是否叫 `DB`，以及目标数据库是否已应用迁移。修改 Wrangler 绑定后需要重新部署 Worker。

如果本机需要通过代理访问 D1 或 Waffo，使用支持环境变量代理的 Node.js 版本（22.x 需至少 22.21.0），在启动 Next.js 的终端设置受信任的 `HTTPS_PROXY`，再运行 `NODE_USE_ENV_PROXY=1 npm run dev`。Node.js 在启动时读取代理配置。参见 [Node.js 代理文档](https://nodejs.org/learn/http/enterprise-network-configuration)。

## 切换到生产环境

为生产环境单独创建 D1 数据库，使用独立的 Worker 名称、数据库绑定和密钥，应用同一个迁移脚本。Next.js 生产环境填写对应的 Worker 地址和密钥。发布 Waffo 正式商品，设置生产商品 ID 和生产私钥，将 `WAFFO_ENV` 设置为 `prod`，并注册正式付款通知。

如果原数据库已有订单，切换前暂停新订单和交付写入，等待进行中的任务结束，并备份原表。迁移时保留订单 UUID、Waffo 订单 ID、状态、邮箱、答案、报告和交付记录。将金额转为整数分写入 `amount_cents`，将 JSON 字段存为文本，将时间统一为 UTC ISO 8601 毫秒格式（如 `2026-12-15T12:00:00.000Z`）。核对订单数量与状态，沿用原 `REPORT_ACCESS_SECRET`，切换后在 Waffo 确认迁移期间的付款通知均已处理，再恢复购买和交付任务。

参考资料：[Cloudflare D1 迁移](https://developers.cloudflare.com/d1/reference/migrations/) · [Cloudflare D1 代理 Worker](https://developers.cloudflare.com/d1/tutorials/build-an-api-to-access-d1/) · [Waffo Pancake 接入指南](https://pancake.waffo.ai/api/skill/waffo-pancake)

## 生产交付定时任务

独立的 [Cloudflare Worker](../cloudflare/report-delivery/wrangler.toml) 每分钟向生产站发送一次鉴权 POST。它没有公共访问地址，也无需 D1、邮件或支付凭据。不要再为同一站点添加第二个定时任务。

用 Wrangler 登录后进入 `cloudflare/report-delivery`。首次部署先运行 `npx wrangler secret put REPORT_CRON_SECRET` 并在提示中输入与当前 Vercel Production 部署一致的密钥，再运行 `npx wrangler deploy`。轮换密钥时需要同步更新两端并确认 Vercel 部署已生效。

在 Cloudflare 的 Worker 日志中检查连续两分钟的 `report_delivery`。空队列应为 `checked=0, failed=0`。401 表示密钥不匹配。503 表示交付或依赖服务异常，结合 Vercel 日志排查。失败订单等待 60 秒后才可再次领取，实际重试通常在失败后的 1–2 分钟内。报告已保存时只重试发送链接。邮件服务接受请求后订单标为已交付，退信需要单独在 Resend 排查。
