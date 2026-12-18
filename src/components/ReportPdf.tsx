import { RELATIONSHIP_REPORT_PRODUCT } from '@/lib/product';
import type { GuideCard } from './guidePresentation';
import { Svg, Path, Circle, Document, Page, StyleSheet, Text, View, pdf } from '@react-pdf/renderer';
import { findingText, paragraphsFor, type ReportData } from './reportPresentation';

const forest = '#142f29';
const gold = '#f3dfbf';
const bronze = '#8a5d35';
const tones = { plain: forest, green: '#346759', amber: bronze, rose: '#914c56' };
const styles = StyleSheet.create({
  page: { paddingHorizontal: 46, paddingTop: 50, paddingBottom: 56, color: '#192d28', backgroundColor: '#f8f7f2', fontSize: 11 },
  label: { fontFamily: 'Helvetica-Bold', fontSize: 8, letterSpacing: 1.2, textTransform: 'uppercase' },
  footer: { position: 'absolute', bottom: 26, left: 46, right: 46, flexDirection: 'row', justifyContent: 'space-between',
    paddingTop: 9, borderTop: '0.7 solid #bfc7bc', fontSize: 9, color: '#50625b' },
  panel: { padding: 22, backgroundColor: forest, borderRadius: 9, color: '#fbfaf2' },
  title: { fontFamily: 'Times-Roman', fontSize: 31, marginTop: 16 },
  chapter: { fontFamily: 'Times-Roman', fontSize: 25, paddingBottom: 7, borderBottom: '1 solid #bfc7bc', marginTop: 19, marginBottom: 8 },
  heading: { fontFamily: 'Helvetica-Bold', fontSize: 12, marginTop: 12, marginBottom: 7 },
  paragraph: { lineHeight: 1.32, marginBottom: 7 },
  line: { flexDirection: 'row', marginBottom: 6 },
  entry: { flex: 1, lineHeight: 1.28 },
  profile: { padding: 16, backgroundColor: '#e8ede5', borderRadius: 7, marginVertical: 8 },
  track: { height: 5, backgroundColor: '#d4dcd3', flex: 1, marginHorizontal: 12 },
});

function Prose({ text }: { text: string }) {
  return paragraphsFor(text).map((paragraph, i) => (
    <Text key={i} style={styles.paragraph} orphans={2} widows={2}>{paragraph}</Text>
  ));
}

function Chapter({ index, data }: { index: number; data: ReportData }) {
  const { title } = data.chapters[index];
  return (
    <Text minPresenceAhead={110} style={styles.chapter}>
      <Text style={{ color: bronze, fontSize: 16 }}>0{index + 1}    </Text>{title}
    </Text>
  );
}

function Group({ title, entries, tone = 'plain', ordered }: {
  title: string;
  entries?: string[];
  tone?: keyof typeof tones;
  ordered?: boolean;
}) {
  if (!entries?.length) return null;
  const color = tones[tone];
  return (
    <View>
      {entries.map((entry, i) => {
        const { label, body } = findingText(entry, i, ordered);
        return (
          <View key={i} wrap={entry.length > 600}>
            {i === 0 && <Text minPresenceAhead={45} style={[styles.heading, { color }]}>{title}</Text>}
            <View style={styles.line}>
              <Text style={{ width: 23, color, fontFamily: 'Helvetica-Bold' }}>{ordered ? i + 1 : '•'}</Text>
              <Text style={styles.entry}>
                {label && <Text style={{ fontFamily: 'Helvetica-Bold' }}>{label}</Text>}{body}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Profile({ data }: { data: ReportData }) {
  return (
    <View style={styles.profile} wrap={false}>
      <View style={{ flexDirection: 'row' }}>
        {data.primary && <Text style={{ flex: 1 }}>Primary pattern   <Text style={{ fontFamily: 'Helvetica-Bold' }}>{data.primary}</Text></Text>}
        <Text style={{ flex: 1 }}>Secondary pattern   <Text style={{ fontFamily: 'Helvetica-Bold' }}>{data.secondary}</Text></Text>
      </View>
      {data.distribution.length > 0 && (
        <View style={{ marginTop: 15 }}>
          <Text style={[styles.label, { color: bronze }]}>Share of quiz score</Text>
          {data.distribution.map(({ key, label, color, share }) => (
            <View key={key} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 7 }}>
              <Text style={{ width: 100 }}>{label}</Text>
              <View style={styles.track}>
                <View style={{ width: `${share}%`, backgroundColor: color, height: 5 }} />
              </View>
              <Text style={{ width: 32, textAlign: 'right' }}>{Math.round(share)}%</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const washes = { lilac: '#f2edf7', paper: '#fffefa', mint: '#e5f0eb', sand: '#f7ecdb' };

function Card({ card }: { card: GuideCard }) {
  const size = card.rows.reduce((n, [, value]) => n + value.length, card.title.length);
  return (
    <View wrap={size > 1000} style={{ marginTop: 11, padding: 16, borderRadius: 9, backgroundColor: washes[card.tone] }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={[styles.label, { color: bronze }]}>{card.label}</Text>
        {card.day && <View style={{ width: 11, height: 11, border: '1 solid #56766b', borderRadius: 2 }} />}
      </View>
      <Text minPresenceAhead={35} style={{ fontFamily: 'Times-Roman', fontSize: 18, color: forest, marginTop: 6 }}>{card.title}</Text>
      {card.rows.map(([label, value]) => (
        <View key={label} style={{ marginTop: 7, flexDirection: 'row' }} wrap={false}>
          {label && <Text style={{ width: 105, paddingRight: 10, color: '#346759', fontFamily: 'Helvetica-Bold', fontSize: 10 }}>{label}</Text>}
          <Text style={[styles.entry, label === 'Try saying' || label === 'You chose' ? { fontFamily: 'Times-Italic', fontSize: 13 } : {}]}>{value}</Text>
        </View>
      ))}
      {card.day && <View style={{ height: 23, borderBottom: '0.6 solid #c9d3c9' }} />}
    </View>
  );
}

function Cycle({ steps }: { steps: string[] }) {
  return (
    <View wrap={false} style={[styles.panel, { padding: 14 }]}>
      {steps.map((step, i) => (
        <View key={i} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 7 }}>
          <Text style={{ fontFamily: 'Times-Roman', fontSize: 17, color: gold, width: 35 }}>0{i + 1}</Text>
          <Text style={{ flex: 1, marginRight: 20, lineHeight: 1.25 }}>{step}</Text>
          {i === 3 && <Svg width={14} height={18} viewBox="0 0 14 18">
            <Path d="M2 16 H11 V3 H2 M5 0 L2 3 L5 6" stroke={gold} strokeWidth={1.3} />
          </Svg>}
          {i < 3 && <Svg width={14} height={18} viewBox="0 0 14 18">
            <Path d="M7 2 V15 M2 10 L7 15 L12 10" stroke={gold} strokeWidth={1.3} />
          </Svg>}
        </View>
      ))}
    </View>
  );
}

function CardChapter({ data, index, cards }: { data: ReportData; index: number; cards: GuideCard[] }) {
  return <>
    <View wrap={false}>
      <Chapter data={data} index={index} />
      <Card card={cards[0]} />
    </View>
    {cards.slice(1).map(card => <Card key={card.label} card={card} />)}
  </>;
}

function Footer() {
  return (
    <View fixed style={styles.footer}>
      <Text>AttachmentStyles.io   /   Private assessment</Text>
      <Text render={({ pageNumber, totalPages }) => `${pageNumber}   /   ${totalPages}`} />
    </View>
  );
}

export function createReportPdf(data: ReportData) {
  const { guide } = data;
  const offset = guide ? 2 : 0;
  return pdf(
    <Document title={data.title} author="Attachment Styles">
      {guide && (
        <Page size="A4" style={[styles.page, { backgroundColor: forest, color: '#fbfaf2', paddingTop: 65 }]}>
          <Text style={[styles.label, { color: gold }]}>AttachmentStyles.io   /   Private edition</Text>
          <Svg width={190} height={150} viewBox="0 0 190 150" style={{ marginTop: 38 }}>
            {[30, 42, 54, 66].map(r => <Circle key={r} cx={70} cy={75} r={r} stroke="#82a596" strokeWidth={1} />)}
            {[30, 42, 54, 66].map(r => <Circle key={r} cx={120} cy={75} r={r} stroke={gold} strokeWidth={1} />)}
          </Svg>
          <Text style={[styles.label, { color: gold, marginTop: 32 }]}>{RELATIONSHIP_REPORT_PRODUCT.name}</Text>
          <Text hyphenationCallback={word => [word]} style={[styles.title, { fontSize: data.title.length > 72 ? 29 : 41 }]}>{data.title}</Text>
          <Text style={{ marginTop: 22, color: gold, fontSize: 15 }}>{data.primary}</Text>
          <View style={{ marginTop: 32, paddingTop: 18, borderTop: '0.6 solid #82a596' }}>
            <Text style={[styles.label, { color: gold }]}>Your practice focus</Text>
            <Text style={{ marginTop: 9, fontFamily: 'Times-Roman', fontSize: 21 }}>{guide.focus}</Text>
          </View>
          <Text style={{ position: 'absolute', bottom: 50, left: 46, color: gold, fontSize: 10 }}>For education and self-reflection. This guide does not provide a clinical diagnosis.</Text>
        </Page>
      )}
      <Page size="A4" style={styles.page}>
        <Footer />
        {!guide && <View style={styles.panel}>
          <Text style={[styles.label, { color: gold }]}>Personalized Relationship Report</Text>
          <Text style={styles.title}>{data.title}</Text>
        </View>}
        <Chapter data={data} index={0} />
        <Profile data={data} />
        {data.tied.length > 1 && <Text style={styles.paragraph}>Your top scores are tied across {data.tied.join(', ')}.</Text>}
        {guide && <View wrap={false} style={styles.panel}>
          <Text style={[styles.label, { color: gold }]}>One thing to try today</Text>
          <Text style={{ marginTop: 8, lineHeight: 1.4 }}>{guide.tip}</Text>
        </View>}
        <Text minPresenceAhead={40} style={styles.heading}>Executive summary</Text>
        <Prose text={data.summary} />
        {data.overview && <>
          <Text minPresenceAhead={40} style={styles.heading}>What this means for you</Text>
          <Prose text={data.overview} />
        </>}
        {guide && <>
          <Chapter data={data} index={1} />
          <Prose text={guide.summary} />
          {guide.evidence.map(card => <Card key={card.label} card={card} />)}
          <Card card={guide.balance} />
          <View wrap={false}>
            <Chapter data={data} index={2} />
            <Cycle steps={guide.steps} />
          </View>
          {guide.interventions.map(card => <Card key={card.label} card={card} />)}
        </>}
        {guide
          ? <CardChapter data={data} index={1 + offset} cards={guide.scenarios} />
          : <Chapter data={data} index={1} />}
        {data.patterns.map(group => <Group key={group.title} {...group} />)}
        <Chapter data={data} index={2 + offset} />
        {data.communication && <Prose text={data.communication} />}
        {guide?.scripts.map(card => <Card key={card.label} card={card} />)}
        {data.needs.map(group => <Group key={group.title} {...group} />)}
        <Chapter data={data} index={3 + offset} />
        {data.compatibility && <Prose text={data.compatibility} />}
        {guide && <Card card={guide.reflection} />}
        {data.matches.map(group => <Group key={group.title} {...group} />)}
        {guide
          ? <CardChapter data={data} index={4 + offset} cards={guide.days} />
          : <Chapter data={data} index={4} />}
        {data.plan.map(group => <Group key={group.title} {...group} />)}
        {data.reflection && (
          <View style={[styles.panel, { marginTop: 16 }]} wrap={data.reflection.length > 1100}>
            <Text minPresenceAhead={45} style={{ color: gold, fontFamily: 'Times-Roman', fontSize: 20, marginBottom: 10 }}>A final reflection</Text>
            <Prose text={data.reflection} />
            {guide && <>
              <Text style={[styles.label, { marginTop: 12, color: gold }]}>One thing I want to keep practicing</Text>
              {[1, 2].map(i => <View key={i} style={{ height: 24, borderBottom: '0.5 solid #82a596' }} />)}
            </>}
          </View>
        )}
      </Page>
    </Document>
  ).toBlob();
}
