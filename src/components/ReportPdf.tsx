import { Document, Page, StyleSheet, Text, View, pdf } from '@react-pdf/renderer';
import { chapters, findingText, paragraphsFor, type ReportData } from './reportPresentation';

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

function Chapter({ index }: { index: number }) {
  const { title } = chapters[index];
  return (
    <Text minPresenceAhead={78} style={styles.chapter}>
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

export function createReportPdf(data: ReportData) {
  return pdf(
    <Document title={data.title} author="Attachment Styles">
      <Page size="A4" style={styles.page}>
        <View fixed style={styles.footer}>
          <Text>Attachment Styles   /   Private assessment</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber}   /   ${totalPages}`} />
        </View>
        <View style={styles.panel}>
          <Text style={[styles.label, { color: gold }]}>Personalized Relationship Report</Text>
          <Text style={styles.title}>{data.title}</Text>
        </View>
        <Chapter index={0} />
        <Profile data={data} />
        <Text minPresenceAhead={40} style={styles.heading}>Executive summary</Text>
        <Prose text={data.summary} />
        {data.overview && <>
          <Text minPresenceAhead={40} style={styles.heading}>What this means for you</Text>
          <Prose text={data.overview} />
        </>}
        <Chapter index={1} />
        {data.patterns.map(group => <Group key={group.title} {...group} />)}
        <Chapter index={2} />
        {data.communication && <Prose text={data.communication} />}
        {data.needs.map(group => <Group key={group.title} {...group} />)}
        <Chapter index={3} />
        {data.compatibility && <Prose text={data.compatibility} />}
        {data.matches.map(group => <Group key={group.title} {...group} />)}
        <Chapter index={4} />
        {data.plan.map(group => <Group key={group.title} {...group} />)}
        {data.reflection && (
          <View style={[styles.panel, { marginTop: 16 }]} wrap={data.reflection.length > 1100}>
            <Text minPresenceAhead={45} style={{ color: gold, fontFamily: 'Times-Roman', fontSize: 20, marginBottom: 10 }}>A final reflection</Text>
            <Prose text={data.reflection} />
          </View>
        )}
      </Page>
    </Document>
  ).toBlob();
}
