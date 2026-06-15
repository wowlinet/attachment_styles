import Link from 'next/link';

const REPORT_DATE = 'June 2026';
const USER_EMAIL = 'john@example.com';

const compatibilityData = [
  {
    style: 'Secure',
    percent: 92,
    color: 'bg-emerald-500',
    light: 'bg-emerald-50',
    text: 'text-emerald-700',
    icon: '🌿',
    detail:
      'A securely attached partner can offer the consistency and reassurance you naturally thrive on, helping you feel safe without needing to seek constant validation.',
  },
  {
    style: 'Anxious',
    percent: 74,
    color: 'bg-amber-500',
    light: 'bg-amber-50',
    text: 'text-amber-700',
    icon: '❤️',
    detail:
      'Two anxious partners may understand each other\'s fears deeply, but it helps to build separate self-soothing routines so reassurance doesn\'t become exhausting.',
  },
  {
    style: 'Fearful',
    percent: 61,
    color: 'bg-violet-500',
    light: 'bg-violet-50',
    text: 'text-violet-700',
    icon: '🔮',
    detail:
      'Fearful partners can create intense, meaningful bonds, yet the push-pull dynamic may require extra patience and clear communication from both sides.',
  },
  {
    style: 'Avoidant',
    percent: 45,
    color: 'bg-blue-500',
    light: 'bg-blue-50',
    text: 'text-blue-700',
    icon: '🧊',
    detail:
      'Avoidant partners value independence, which can feel like distance to you. Growth comes from respecting space while expressing needs calmly and directly.',
  },
];

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={centered ? 'text-center' : ''}>
      {eyebrow && (
        <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-600 mb-3">
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight mb-4 ${
          dark ? 'text-stone-50' : 'text-stone-800'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg max-w-2xl ${centered ? 'mx-auto' : ''} ${
            dark ? 'text-stone-300' : 'text-stone-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

function PatternCard({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-stone-800 mb-3">{title}</h3>
      <p className="text-stone-600 leading-relaxed">{children}</p>
    </div>
  );
}

function BentoCard({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-3xl p-7 shadow-sm border border-stone-100 flex flex-col justify-center">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-lg font-bold text-stone-800 mb-2">{title}</h3>
      <p className="text-stone-600 leading-relaxed">{children}</p>
    </div>
  );
}

function TraitCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
      <h4 className="text-lg font-bold text-stone-800 mb-2">{title}</h4>
      <p className="text-stone-600 leading-relaxed">{children}</p>
    </div>
  );
}

export default function ReportLandingPage() {
  return (
    <div className="bg-stone-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-100 via-amber-50/40 to-stone-50 pt-20 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-amber-600 mb-5">
            Personalized Relationship Report
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-800 mb-5 tracking-tight">
            Your Relationship Blueprint
          </h1>
          <p className="text-lg sm:text-xl text-stone-600 mb-12 max-w-2xl mx-auto">
            A personalized attachment analysis based on your assessment responses.
          </p>

          <div className="bg-white rounded-[2rem] shadow-xl border border-stone-100 p-8 sm:p-12 max-w-2xl mx-auto">
            <div className="text-5xl mb-5">❤️</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-800 mb-2">
              Anxious-Preoccupied
            </h2>
            <p className="text-lg font-medium text-amber-600 mb-5">
              Relationship Seeker
            </p>
            <p className="text-stone-600 leading-relaxed max-w-md mx-auto mb-8">
              You crave emotional closeness, value deep connection, and invest
              heavily in your relationships.
            </p>

            <div className="pt-8 border-t border-stone-100">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-2">
                Generated For
              </p>
              <p className="text-stone-800 font-semibold">{USER_EMAIL}</p>
              <p className="text-stone-500 text-sm">{REPORT_DATE}</p>
            </div>
          </div>

          <div className="mt-12">
            <Link
              href="/test"
              className="inline-flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-2xl text-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Get Your Own Blueprint
              <svg
                className="ml-2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
            <p className="mt-4 text-sm text-stone-500">
              Free 5-minute quiz • No email required for results
            </p>
          </div>
        </div>
      </section>

      {/* Attachment Profile */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Attachment Profile"
            title="How Your Attachment Styles Break Down"
            subtitle="Your attachment pattern is a blend of four styles. Here is how yours currently shows up."
          />

          <div className="mt-14 grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-center">
              <div
                className="relative w-64 h-64 rounded-full"
                style={{
                  background:
                    'conic-gradient(#f59e0b 0deg 180deg, #3b82f6 180deg 331.2deg, #22c55e 331.2deg 360deg)',
                }}
              >
                <div className="absolute inset-0 m-auto w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-inner">
                  <div className="text-center">
                    <p className="text-sm text-stone-500 font-medium">Dominant</p>
                    <p className="text-2xl font-bold text-stone-800">50%</p>
                    <p className="text-sm text-amber-600 font-semibold">Anxious</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="text-stone-700 font-medium">Anxious 50%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-stone-700 font-medium">Avoidant 42%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-stone-700 font-medium">Secure 8%</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-stone-50 rounded-2xl p-6 border border-stone-100">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-2">
                  Primary Style
                </p>
                <p className="text-2xl font-bold text-stone-800">Anxious-Preoccupied</p>
              </div>
              <div className="bg-stone-50 rounded-2xl p-6 border border-stone-100">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-2">
                  Secondary Influence
                </p>
                <p className="text-2xl font-bold text-stone-800">Dismissive-Avoidant</p>
              </div>
              <p className="text-stone-600 leading-relaxed">
                You show a strong desire for connection combined with occasional
                fears of rejection and abandonment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Relationship Blueprint */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Relationship Blueprint"
            title="What You Need, Want & Value Most"
          />

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100">
              <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center mb-5">
                <span className="text-2xl">💝</span>
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-4">Emotional Needs</h3>
              <ul className="space-y-3">
                {['Consistency', 'Reassurance', 'Closeness', 'Open Communication'].map(
                  (item) => (
                    <li
                      key={item}
                      className="flex items-center text-stone-600"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-3" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-5">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-4">Relationship Goals</h3>
              <ul className="space-y-3">
                {['Long-Term Commitment', 'Emotional Safety', 'Mutual Growth'].map(
                  (item) => (
                    <li
                      key={item}
                      className="flex items-center text-stone-600"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-3" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-5">
                <span className="text-2xl">🌿</span>
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-4">Core Values</h3>
              <ul className="space-y-3">
                {['Trust', 'Loyalty', 'Intimacy'].map((item) => (
                  <li
                    key={item}
                    className="flex items-center text-stone-600"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Three Key Patterns */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Three Key Patterns"
            title="The Patterns That Shape Your Relationships"
            subtitle="Recognizing these patterns is the first step toward changing them."
          />

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            <PatternCard icon="❤️" title="Seeking Reassurance">
              Changes in communication can sometimes create uncertainty. You
              naturally look for confirmation that the relationship is secure.
            </PatternCard>
            <PatternCard icon="🤝" title="Rapid Emotional Investment">
              You tend to form emotional bonds quickly and value closeness early
              in relationships.
            </PatternCard>
            <PatternCard icon="🔍" title="Sensitivity To Distance">
              Periods of emotional distance can feel more significant to you than
              they may actually be.
            </PatternCard>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Your Relationship Strengths"
            title="What Makes You a Great Partner"
          />

          <div className="mt-14 grid sm:grid-cols-2 gap-5">
            <BentoCard icon="❤️" title="Emotional Awareness">
              You notice emotional shifts quickly.
            </BentoCard>
            <BentoCard icon="🤝" title="Loyalty">
              You stay committed through challenges.
            </BentoCard>
            <BentoCard icon="🌱" title="Growth Mindset">
              You actively seek self-improvement.
            </BentoCard>
            <BentoCard icon="💬" title="Communication">
              You value open emotional conversations.
            </BentoCard>
          </div>
        </div>
      </section>

      {/* Emotional Triggers */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Emotional Triggers"
            title="Moments That Can Knock You Off Center"
            subtitle="When these situations show up, your attachment system is more likely to activate."
          />

          <div className="mt-14 relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-stone-200" />

            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  icon: '📱',
                  title: 'Delayed Replies',
                  text: 'Long response times may create uncertainty.',
                },
                {
                  icon: '❌',
                  title: 'Cancelled Plans',
                  text: 'Unexpected changes can feel personal.',
                },
                {
                  icon: '😶',
                  title: 'Emotional Distance',
                  text: 'Reduced affection may trigger concern.',
                },
                {
                  icon: '⚡',
                  title: 'Mixed Signals',
                  text: 'Inconsistent communication can increase anxiety.',
                },
              ].map((trigger) => (
                <div
                  key={trigger.title}
                  className="relative bg-stone-50 rounded-3xl p-6 border border-stone-100"
                >
                  <div className="text-3xl mb-4">{trigger.icon}</div>
                  <h3 className="text-lg font-bold text-stone-800 mb-2">
                    {trigger.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {trigger.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blind Spots */}
      <section className="py-20 bg-stone-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Hidden Blind Spots"
            title="Patterns You Might Not See Yet"
            subtitle="These unconscious habits can quietly shape how you show up in love."
            dark
          />

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              'You may interpret space as rejection.',
              'You may underestimate your own emotional resilience.',
              'You sometimes seek reassurance before fully evaluating the situation.',
            ].map((spot, index) => (
              <div
                key={index}
                className="bg-stone-800/60 border border-stone-700 rounded-3xl p-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500 mb-4">
                  Blind Spot #{index + 1}
                </p>
                <p className="text-xl font-medium text-stone-100 leading-relaxed">
                  {spot}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compatibility Analysis */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Compatibility Analysis"
            title="How You Pair With Each Attachment Style"
            subtitle="Compatibility is not destiny — it is information. Click any card to learn more."
          />

          <div className="mt-14 space-y-4">
            {compatibilityData.map((item) => (
              <details
                key={item.style}
                className="group bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer p-6 list-none">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-stone-800">
                        {item.style}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-2xl font-bold text-stone-800">
                        {item.percent}%
                      </span>
                      <span className="block text-xs text-stone-500">
                        match
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center group-open:rotate-180 transition-transform">
                      <svg
                        className="w-4 h-4 text-stone-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </summary>
                <div className="px-6 pb-6 pt-0">
                  <div className="h-2 w-full bg-stone-100 rounded-full mb-4 overflow-hidden">
                    <div
                      className={`h-full ${item.color}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                  <p className="text-stone-600 leading-relaxed">{item.detail}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal Partner */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Your Ideal Partner"
            title="The Qualities That Help You Feel Secure"
          />

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <TraitCard title="Emotionally Available">
              Open with emotions and comfortable with intimacy.
            </TraitCard>
            <TraitCard title="Consistent">
              Reliable communication patterns.
            </TraitCard>
            <TraitCard title="Patient">
              Able to provide reassurance.
            </TraitCard>
            <TraitCard title="Supportive">
              Encourages healthy growth.
            </TraitCard>
          </div>
        </div>
      </section>

      {/* Communication Style */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Communication Style"
            title="How You Communicate Under Different Conditions"
          />

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 rounded-3xl p-8 border border-emerald-100">
              <h3 className="text-xl font-bold text-emerald-900 mb-6">
                When Feeling Secure
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Open', 'Warm', 'Affectionate', 'Supportive'].map((tag) => (
                  <span
                    key={tag}
                    className="bg-white text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100">
              <h3 className="text-xl font-bold text-amber-900 mb-6">
                When Feeling Stressed
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Seek Reassurance', 'Need Clarification', 'Fear Disconnection'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="bg-white text-amber-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 30-Day Growth Roadmap */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="30-Day Growth Roadmap"
            title="A Gentle Plan to Build More Security"
            subtitle="Small, consistent steps over four weeks can start to rewire your relationship patterns."
          />

          <div className="mt-14 relative">
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-stone-200" />

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { week: 'Week 1', task: 'Identify emotional triggers' },
                { week: 'Week 2', task: 'Practice self-soothing' },
                { week: 'Week 3', task: 'Challenge assumptions' },
                { week: 'Week 4', task: 'Build secure habits' },
              ].map((step) => (
                <div key={step.week} className="relative text-center">
                  <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-5 relative z-10">
                    {step.week.replace('Week ', 'W')}
                  </div>
                  <p className="text-sm font-bold uppercase tracking-wide text-stone-400 mb-2">
                    {step.week}
                  </p>
                  <p className="text-lg font-semibold text-stone-800">
                    {step.task}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Action Plan */}
      <section className="py-20 bg-gradient-to-b from-stone-50 to-amber-50/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Personalized Action Plan"
            title="A Pocket-Sized Guide for Big Moments"
            subtitle="This is the section readers screenshot most. Keep it visible and easy to return to."
          />

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-8 shadow-md border border-stone-100">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 mb-4">
                Step 1
              </p>
              <h3 className="text-xl font-bold text-stone-800 mb-3">
                Before Seeking Reassurance
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Pause for 10 minutes.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md border border-stone-100">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 mb-4">
                Step 2
              </p>
              <h3 className="text-xl font-bold text-stone-800 mb-3">
                Ask Yourself
              </h3>
              <ul className="space-y-2 text-stone-600 leading-relaxed">
                <li>What evidence supports this concern?</li>
                <li>Could there be another explanation?</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md border border-stone-100">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 mb-4">
                Step 3
              </p>
              <h3 className="text-xl font-bold text-stone-800 mb-3">
                Practice
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Replace assumptions with direct communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Continue Your Growth Journey"
            title="What Would You Like to Do Next?"
          />

          <div className="mt-14 grid md:grid-cols-2 gap-6">
            <div className="bg-stone-50 rounded-3xl p-8 sm:p-10 border border-stone-100 flex flex-col">
              <span className="text-4xl mb-4">💕</span>
              <h3 className="text-2xl font-bold text-stone-800 mb-3">
                Compare With Your Partner
              </h3>
              <p className="text-stone-600 leading-relaxed mb-8 flex-1">
                Discover how your attachment styles interact.
              </p>
              <Link
                href="/test"
                className="inline-flex items-center justify-center bg-stone-800 hover:bg-stone-900 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
              >
                Generate Compatibility Report
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>

            <div className="bg-stone-50 rounded-3xl p-8 sm:p-10 border border-stone-100 flex flex-col">
              <span className="text-4xl mb-4">📘</span>
              <h3 className="text-2xl font-bold text-stone-800 mb-3">
                Attachment Learning Center
              </h3>
              <p className="text-stone-600 leading-relaxed mb-8 flex-1">
                Recommended articles and exercises.
              </p>
              <Link
                href="/articles"
                className="inline-flex items-center justify-center bg-white hover:bg-stone-100 text-stone-800 border-2 border-stone-200 font-semibold px-6 py-3.5 rounded-xl transition-colors"
              >
                Explore Resources
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
