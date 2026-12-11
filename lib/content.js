// All page text and data in one place. Edit here to change what the site says.

import face1 from "@/assets/moli/face1.webp";
import face4 from "@/assets/moli/face4.webp";
import face6 from "@/assets/moli/face6.webp";
import face7 from "@/assets/moli/face7.webp";
import face9 from "@/assets/moli/face9.webp";
import pose1 from "@/assets/moli/pose1.webp";
import pose4 from "@/assets/moli/pose4.webp";
import pose5 from "@/assets/moli/pose5.webp";

// Where the "Сайт руу орох" buttons lead. Change this when the main Moli site moves.
export const SITE_URL = "https://claude.ai/artifact/9zGWstwu5Zcstjb16ZP6bk";

// Chapter list shown in the top HUD. `id` must match the section id on the page.
export const SCENES = [
  { id: "hero", no: "01", title: "Танилцуулга" },
  { id: "question", no: "02", title: "Асуулт" },
  { id: "numbers", no: "03", title: "Тоо баримт" },
  { id: "why", no: "04", title: "Шалтгаан" },
  { id: "journey", no: "05", title: "Аялал" },
  { id: "features", no: "06", title: "Боломжууд" },
  { id: "expert", no: "07", title: "Мэргэжилтэн" },
  { id: "credits", no: "08", title: "Баг" },
  { id: "finale", no: "09", title: "Эхлэл" },
];

export const ADVISOR = { role: "Хариуцсан багш", name: "Б. Мөнгөн-эрдэнэ" };

export const TEAM = [
  { name: "Сарангуа", role: "Team Lead", face: face6, lead: true },
  { name: "Аригбөх", role: "Web Developer", face: face9 },
  { name: "Тэлмүүн", role: "Web Developer", face: face4 },
  { name: "Отгонзул", role: "Graphic Designer", face: face7 },
  { name: "Энэрэл", role: "Graphic Designer", face: face1 },
];

export const HERO = {
  kicker: "Career Compass · 1–12-р анги",
  lines: ["Ирээдүйгээ", "мэдлэгтэйгээр", "сонго."],
  accentLine: 1,
  lead:
    "Moli нь 1–12-р ангийн сурагч бүрийг насанд нь тохирсон хичээл, тоглоом, мэргэжлийн тест, их сургуулийн мэдээлэл, мэргэжилтэнтэй хийх шууд яриагаар ирээдүйн сонголтод нь хөтөлдөг платформ.",
  chips: [
    { n: "43", t: "мэргэжил" },
    { n: "61", t: "их сургууль" },
    { n: "30", t: "асуулттай тест" },
  ],
};

export const MARQUEE = ["Мэргэжлийн тест", "43 мэргэжил", "61 их сургууль", "Мэргэжилтэнтэй дуудлага", "Дадал хөтлөгч", "Хүүхдийн тоглоом", "Гэр бүлийн горим"];

export const QUESTION = {
  words: ["«Чи", "том", "болоод", "юу", "болмоор", "байна?»"],
  accent: [3, 4],
  bubbles: ["Мэдэхгүй…", "Эмч?", "Програмист?", "Ээж маань хэлсэн…", "Найз маань сонгосон…", "Хэзээ шийдэх юм бэ?"],
  outro: "Ихэнх сурагч энэ асуултад «мэдэхгүй» гэж хариулдаг.",
};

// Source: Ministry of Labour and Social Protection of Mongolia, 2024 data.
export const STATS = [
  { value: 53, decimals: 0, pre: "Ажиллагсдын", text: "нь сурсан мэргэжлээсээ өөр салбарт ажилладаг", color: "#FF5C7C" },
  { value: 28.6, decimals: 1, pre: "Төгсөгчдийн", text: "нь мэргэжлээрээ огт ажилладаггүй", color: "#9B7BFF" },
  { value: 15.7, decimals: 1, pre: "Ердөө", text: "нь л мэргэжилдээ сэтгэл хангалуун байдаг", color: "#FFC93C" },
];
export const STATS_SOURCE = "Эх сурвалж: Хөдөлмөр, нийгмийн хамгааллын яам, 2024 оны мэдээлэл";

export const REASONS = [
  { title: "Мэдээлэл тархай", text: "Мэргэжил, цалин, сургуулийн найдвартай мэдээлэл нэг дор цэгцлэгдээгүй." },
  { title: "Өөрийгөө таньдаггүй", text: "Сонирхол, чадвараа тодорхойлох хялбар хэрэгсэл сурагчдад дутмаг." },
  { title: "Хэтэрхий оройтдог", text: "Ихэнх нь мэргэжлээ 11–12-р ангидаа л анх бодож эхэлдэг." },
];

export const ZONES = [
  {
    key: "kids",
    grades: "1–5",
    name: "Moli Kids",
    mood: "Хөгжилтэй, аюулгүй",
    items: ["9 хөгжилтэй тоглоом", "Бага ангийн хичээл", "Эцэг эхийн дэлгэцийн хязгаар"],
    img: pose1,
  },
  {
    key: "explore",
    grades: "6–9",
    name: "Moli Explore",
    mood: "Цэгцтэй, урам өгөх",
    items: ["Хичээл, шалгалтын бэлтгэл", "Зорилго, дадал хөтлөгч", "Мэргэжлийн тест"],
    img: pose5,
  },
  {
    key: "future",
    grades: "10–12",
    name: "Moli Future",
    mood: "Минимал, баримттай",
    items: ["43 мэргэжил, цалин, эрэлт", "61 их, дээд сургууль", "ЭЕШ-ын бэлтгэл"],
    img: pose4,
  },
];

export const FEATURES = [
  { icon: "🎯", title: "Holland тест", text: "30 асуултаар сонирхлоо тодорхойлж, тохирох 3–5 чиглэлийг шалтгаантай нь авна." },
  { icon: "💼", title: "43 мэргэжил", text: "Цалин, эрэлт, хаана сурах, гадаадад ажиллах боломжийг эх сурвалжтай нь." },
  { icon: "🎓", title: "61 их сургууль", text: "Хот, хөтөлбөрөөр нь шүүж, хаана сурахаа төлөвлөнө." },
  { icon: "🔥", title: "Дадал хөтлөгч", text: "Сарын хүснэгтээр өдөр тутмын дадлаа хянаж, зорилгодоо хүрнэ." },
  { icon: "🎮", title: "Хүүхдийн тоглоом", text: "Санах ой, тооцоо, үг бүтээх 9 тоглоом бага ангийнхныг сургана." },
  { icon: "👨‍👩‍👧", title: "Гэр бүлийн горим", text: "Эцэг эх хүүхдийнхээ дэлгэцийн цагийг тохируулж, урам өгнө." },
];

export const EXPERT = {
  title: ["Мэргэжилтэнтэй", "шууд ярилц"],
  lead: "Сонирхож буй мэргэжлээрээ 4–5 жил ажилласан хүмүүстэй видео дуудлагаар ярилцаж, ажил нь ямар байдгийг өөрөө асуу.",
  steps: ["Мэргэжил сонго", "Цаг сонго", "Видео дуудлага"],
  caller: { initial: "Б", name: "Мэргэжилтэн", job: "Програмист · 5 жил" },
  ticket: { day: "Лхагва", time: "14:00–15:00", price: "20,000₮", note: "Жишээ цаг, үнэ" },
};
