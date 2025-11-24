import { v4 as uuid } from "uuid";
import {
  Apartment,
  Building,
  Expense,
  Message,
  Payment,
  PaymentCycle,
  Receipt,
  ResidentLink,
  ServiceRequest,
  User
} from "../domain/models";

// =========================
// BUILDING
// =========================

export const buildings: Building[] = [
  {
    id: "b1",
    name: "אלון 3",
    address: "רחוב אלון 3, חריש",
    unitsCount: 26,
    currency: "ILS",
    timezone: "Asia/Jerusalem",
    logoUrl: ""
  }
];

// =========================
// APARTMENTS 1–26
// =========================

export const apartments: Apartment[] = Array.from({ length: 26 }).map((_, i) => ({
  id: `${i + 1}`,
  buildingId: "b1",
  number: `${i + 1}`,
  floor: Math.floor(i / 2)
}));

// =========================
// USERS
// =========================

export const users: User[] = [
  // ----- MANAGER -----
  {
    id: "manager-1",
    fullName: "גבריאל בראשי",
    email: "gavrielb@chipper.co.il",
    phone: "0505858332",
    role: "manager",
    status: "active",
    password: "123456"
  },

  // ----- RESIDENT FOR APARTMENT 5 (u27) -----
  {
    id: "u27",
    fullName: "גבריאל בר",
    email: "gavbar050@gmail.com",
    phone: "0533220448",
    role: "resident",
    status: "active",
    password: "112233"
  },

  // ----- OTHER RESIDENTS -----
  {
    id: "u1",
    fullName: "כפיר סגרון",
    email: "kfir.sagron@alon3.com",
    phone: "0506789979",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u2",
    fullName: "בת חן סגרון",
    email: "bathen.sagron@alon3.com",
    phone: "0507170912",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u3",
    fullName: "הודיה לוי",
    email: "hodaya.levi@alon3.com",
    phone: "0509114489",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u4",
    fullName: "יורם בן דוד",
    email: "yoram.bendavid@alon3.com",
    phone: "0505068895",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u5",
    fullName: "אסף נטרה",
    email: "Liam3assefa@gmail.com",
    phone: "0526660799",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u6",
    fullName: "קרן חביף",
    email: "karenlokier@gmail.com",
    phone: "0538299731",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u7",
    fullName: "תהילה טירי",
    email: "tehila1966@gmail.com",
    phone: "0556671795",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u8",
    fullName: "דוד דניסוב",
    email: "david.denisov@alon3.com",
    phone: "0507169249",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u9",
    fullName: "הודיה ישראל",
    email: "Hodayae1989@gmail.com",
    phone: "0548057183",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u10",
    fullName: "דבי סקורי",
    email: "debisakuri@gmail.com",
    phone: "0547840547",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u11",
    fullName: "רביד ידומי",
    email: "ravid.ydomy@alon3.com",
    phone: "0523134742",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u12",
    fullName: "פאני ומירו",
    email: "fani.miro@alon3.com",
    phone: "0549812182",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u13",
    fullName: "דמיטרי זלדקין",
    email: "dmitry.zaldkin@alon3.com",
    phone: "0546330250",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u14",
    fullName: "חמי ארלנגר",
    email: "chemisapir@gmail.com",
    phone: "0502205547",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u15",
    fullName: "שירה בראון",
    email: "shira.brown@alon3.com",
    phone: "0584709651",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u16",
    fullName: "בטי יעקב",
    email: "betyyaakov1965@gmail.com",
    phone: "0549390240",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u17",
    fullName: "ינון אהרונסון",
    email: "yinon.aharons@alon3.com",
    phone: "0526300532",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u18",
    fullName: "אבי סיילו",
    email: "avi.sailo@alon3.com",
    phone: "0506312414",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u19",
    fullName: "שני וקנין",
    email: "shani.waknin@alon3.com",
    phone: "0586851432",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u20",
    fullName: "אלחנן כפיר",
    email: "elhanan.kfir@alon3.com",
    phone: "0543149032",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u21",
    fullName: "לירוי לוי",
    email: "leroy.levi@alon3.com",
    phone: "0503910108",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u22",
    fullName: "מאור יפרח",
    email: "maorifrah111@gmail.com",
    phone: "0505154135",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u23",
    fullName: "אליהו אליצור",
    email: "eliyahu.elitzur@alon3.com",
    phone: "0549809050",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u24",
    fullName: "רפי מזרחי",
    email: "rifrafmiz@gmail.com",
    phone: "0506549871",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u25",
    fullName: "עדינה זבולון",
    email: "adina2@012.net.il",
    phone: "0509300706",
    role: "resident",
    status: "active",
    password: "123456"
  },
  {
    id: "u26",
    fullName: "ליאור",
    email: "lior@alon3.com",
    phone: "0556676763",
    role: "resident",
    status: "active",
    password: "123456"
  }
];

// =========================
// RESIDENT LINKS
// =========================

export const residentLinks: ResidentLink[] = [
  // Apartment 5 resident
  { userId: "u27", apartmentId: "5", startDate: new Date().toISOString() },

  { userId: "u1", apartmentId: "1", startDate: new Date().toISOString() },
  { userId: "u2", apartmentId: "1", startDate: new Date().toISOString() },
  { userId: "u3", apartmentId: "2", startDate: new Date().toISOString() },
  { userId: "u4", apartmentId: "3", startDate: new Date().toISOString() },
  { userId: "u5", apartmentId: "4", startDate: new Date().toISOString() },
  { userId: "u6", apartmentId: "6", startDate: new Date().toISOString() },
  { userId: "u7", apartmentId: "7", startDate: new Date().toISOString() },
  { userId: "u8", apartmentId: "8", startDate: new Date().toISOString() },
  { userId: "u9", apartmentId: "9", startDate: new Date().toISOString() },
  { userId: "u10", apartmentId: "10", startDate: new Date().toISOString() },
  { userId: "u11", apartmentId: "11", startDate: new Date().toISOString() },
  { userId: "u12", apartmentId: "12", startDate: new Date().toISOString() },
  { userId: "u13", apartmentId: "13", startDate: new Date().toISOString() },
  { userId: "u14", apartmentId: "14", startDate: new Date().toISOString() },
  { userId: "u15", apartmentId: "15", startDate: new Date().toISOString() },
  { userId: "u16", apartmentId: "16", startDate: new Date().toISOString() },
  { userId: "u17", apartmentId: "17", startDate: new Date().toISOString() },
  { userId: "u18", apartmentId: "18", startDate: new Date().toISOString() },
  { userId: "u19", apartmentId: "19", startDate: new Date().toISOString() },
  { userId: "u20", apartmentId: "20", startDate: new Date().toISOString() },
  { userId: "u21", apartmentId: "21", startDate: new Date().toISOString() },
  { userId: "u22", apartmentId: "22", startDate: new Date().toISOString() },
  { userId: "u23", apartmentId: "23", startDate: new Date().toISOString() },
  { userId: "u24", apartmentId: "24", startDate: new Date().toISOString() },
  { userId: "u25", apartmentId: "25", startDate: new Date().toISOString() },
  { userId: "u26", apartmentId: "26", startDate: new Date().toISOString() }
];

// EMPTY ARRAYS
export const paymentCycles: PaymentCycle[] = [];
export const payments: Payment[] = [];
export const expenses: Expense[] = [];
export const serviceRequests: ServiceRequest[] = [];
export const messages: Message[] = [];
export const receipts: Receipt[] = [];

// ID GENERATOR
export function nextId(prefix: string) {
  return `${prefix}_${uuid()}`;
}
