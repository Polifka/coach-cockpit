import Airtable from "airtable";

const token = process.env.AIRTABLE_ACCESS_TOKEN;
const baseId = process.env.AIRTABLE_BASE_ID;

// Fallback to local mock data if Airtable credentials are not set up yet
export const isAirtableConfigured = !!(token && baseId);

let base: any = null;
if (isAirtableConfigured) {
  base = new Airtable({ apiKey: token }).base(baseId!);
}

export interface AirtableKunde {
  id: string;
  name: string;
  coach: string;
  start: string;
  kks: number;
}

export interface AirtableCheckin {
  id: string;
  kundeName: string;
  date: string;
  befinden: number;
  zufriedenheit: number;
  uebungen: string;
  schmerzen: string;
  fortschritte: string;
  fokus: string;
  struggle: string;
  support: string;
}

export interface AirtableTesting {
  id: string;
  kundeName: string;
  date: string;
  score: number;
}

// Fallback Mock Data
const mockKunden: AirtableKunde[] = [
  {
    id: "1",
    name: "Yvonne Gottschlich",
    coach: "Silvester Neidhardt",
    start: "2026-01-15",
    kks: 72,
  },
  {
    id: "2",
    name: "Alexander Vance",
    coach: "Coach Marcus",
    start: "2023-10-01",
    kks: 62.4,
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    coach: "Coach Marcus",
    start: "2023-09-15",
    kks: 89.1,
  }
];

const mockCheckins: AirtableCheckin[] = [
  {
    id: "1042",
    kundeName: "Yvonne Gottschlich",
    date: "2026-06-30 17:28",
    befinden: 4,
    zufriedenheit: 4,
    uebungen: "Gelenkhygiene täglich! Tut gut und bringt mich weiter. Unregelmäßig Aufgaben aus den letzten Einheiten, die immernoch nicht richtig gut sind. Dazu einzelne Übungen aus dem dienstags zoom Training, die gut tun! zB weiter und länger hängen an der Stange, Füße und Hüfte 1x Woche ausgiebig das aktuelle Training",
    schmerzen: "die Linke Hüfte macht nach wie vor große Probleme, statt dehen hab ich jetzt die Triggerpunkte im Training und arbeite mich dort rein Ich fühle mich gut, stark und beweglich, habe aber weiterhin Probleme in der Statik vom linken Knie, linke Hüfte, unterer Rücken..... Zuletzt war wegen der Hitze auch nicht an viel Training zu denken. Schmerzfrei in der linken Achillessehene wird ganz langsam besser",
    fortschritte: "Ich fühle mich gut, stark und beweglich, Schmerzfrei in der linken Achillessehene wird ganz langsam besser",
    fokus: "Schmerzfrei linkes Knie/Hüfte noch mehr Beweglichkeit in den Ketten",
    struggle: "- mit der Hitze ist Training kaum möglich, es zehrt zeit für ein ausgiebiges Training finden",
    support: "Danke, ich habe viel Input und schätze das auch sehr",
  }
];

const mockTestings: AirtableTesting[] = [
  { id: "t1", kundeName: "Yvonne Gottschlich", date: "2026-01-15", score: 58 },
  { id: "t2", kundeName: "Yvonne Gottschlich", date: "2026-03-12", score: 64 },
  { id: "t3", kundeName: "Yvonne Gottschlich", date: "2026-05-10", score: 72 },
];

export async function getKunden(): Promise<AirtableKunde[]> {
  if (!isAirtableConfigured) {
    return [];
  }

  try {
    const records = await base("Kunden").select().all();
    return records
      .map((record: any) => ({
        id: record.id,
        name: record.get("Name des Klienten") || record.get("Name") || "",
        coach: record.get("Zuständiger Coach") || record.get("Coach") || "",
        start: record.get("Coaching-Beginn") || record.get("Coaching-Start") || "",
        kks: Number(record.get("Aktueller KKS-Score")) || Number(record.get("KKS-Score")) || Number(record.get("KKS")) || 0,
      }))
      .filter((k) => k.name.trim() !== "");
  } catch (error) {
    console.error("Error fetching Kunden from Airtable:", error);
    return [];
  }
}

export async function getCheckinsByKunde(name: string): Promise<AirtableCheckin[]> {
  if (!isAirtableConfigured) {
    return [];
  }

  try {
    // 1. Fetch Kunden to find the correct record ID
    const kunden = await getKunden();
    const customer = kunden.find((k) => k.name.toLowerCase() === name.toLowerCase());
    if (!customer) {
      return [];
    }
    const customerRecordId = customer.id;

    // 2. Fetch all CheckIns and filter locally by linked Record ID
    const records = await base("Check Ins").select().all();

    const mapped = records.map((record: any) => {
      const customerVal = record.get("Kunde");
      const kundeArray = Array.isArray(customerVal) ? customerVal : customerVal ? [customerVal] : [];
      const belongsToKunde = kundeArray.includes(customerRecordId);

      return {
        id: record.id,
        kundeName: name,
        belongsToKunde,
        date: record.get("Antwortdatum") || record.get("Datum") || "",
        befinden: Number(record.get("Skala_Befinden")) || Number(record.get("Befinden")) || 0,
        zufriedenheit: Number(record.get("Skala_Zufriedenheit")) || Number(record.get("Zufriedenheit")) || 0,
        uebungen: record.get("Freitext_Uebungen") || record.get("Uebungen") || "",
        schmerzen: record.get("Freitext_Schmerzen") || record.get("Schmerzen") || record.get("Probleme") || "",
        fortschritte: record.get("Freitext_Fortschritte") || record.get("Fortschritte") || "",
        fokus: record.get("Freitext_Ziele") || record.get("Ziele") || record.get("Fokus") || "",
        struggle: record.get("Freitext_Struggle") || record.get("Struggle") || "",
        support: record.get("Freitext_Support") || record.get("Support") || "",
      };
    });

    const filtered = mapped.filter((c) => c.belongsToKunde);
    return filtered.sort((a, b) => new Date(b.date.replace(" ", "T")).getTime() - new Date(a.date.replace(" ", "T")).getTime());
  } catch (error) {
    console.error(`Error fetching Check-ins for ${name} from Airtable:`, error);
    return [];
  }
}

export async function getKksTestingsByKunde(name: string): Promise<AirtableTesting[]> {
  if (!isAirtableConfigured) {
    return [];
  }

  try {
    // 1. Fetch Kunden to find the correct record ID
    const kunden = await getKunden();
    const customer = kunden.find((k) => k.name.toLowerCase() === name.toLowerCase());
    if (!customer) {
      return [];
    }
    const customerRecordId = customer.id;

    // 2. Fetch all KKSTestings and filter locally by linked Record ID
    const records = await base("KKS Testing").select().all();

    const mapped = records.map((record: any) => {
      const customerVal = record.get("Kunde");
      const kundeArray = Array.isArray(customerVal) ? customerVal : customerVal ? [customerVal] : [];
      const belongsToKunde = kundeArray.includes(customerRecordId);

      return {
        id: record.id,
        kundeName: name,
        belongsToKunde,
        date: record.get("Test-Datum") || record.get("Datum") || "",
        score: Number(record.get("KKS_Score")) || Number(record.get("KKS-Score")) || Number(record.get("Score")) || 0,
      };
    });

    const filtered = mapped.filter((t) => t.belongsToKunde);
    return filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  } catch (error) {
    console.error(`Error fetching KKS Testings for ${name} from Airtable:`, error);
    return [];
  }
}
