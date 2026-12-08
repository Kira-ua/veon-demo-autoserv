// Client facts for the homepage. Source: veon/client.json, design/concept.md (prices from /price-sto and service page titles).
export const contact = {
  name: "Ваш автосервіс",
  phoneHref: "tel:+380662651929",
  phoneText: "(066) 265-19-29",
  email: "info@autoserv.lviv.ua",
  emailHref: "mailto:info@autoserv.lviv.ua",
  hours: "Пн–Сб 10:00–19:00",
  address: "вул. Зелена, 20, Львів",
  mapHref: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("вул. Зелена, 20, Львів"),
} as const;

export const futureNote = "Розділ у розробці";

export const nav = [
  { href: "#services", label: "Послуги" },
  { href: "#prices", label: "Ціни" },
  { href: "#offer", label: "Акція" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const futureNav = ["Автозапчастини", "Про сервіс"] as const;

export interface Symptom {
  id: string;
  phrase: string;
  service: string;
  price: string;
  priceNote?: string;
  text: string;
  offerLink?: boolean;
}

// C-004, C-005, products_services; prices: /price-sto and /service/*.html titles (crawl.json).
export const symptoms: Symptom[] = [
  {
    id: "check-engine",
    phrase: "Горить Check Engine",
    service: "Компʼютерна діагностика",
    price: "від 600 грн",
    text: "Діагностика всіх вузлів автомобіля на сучасному обладнанні.",
  },
  {
    id: "suspension",
    phrase: "Стукає підвіска на ямах",
    service: "Діагностика ходової",
    price: "від 600 грн",
    text: "Перевіряємо ходову частину на вібростенді.",
  },
  {
    id: "start",
    phrase: "Авто погано заводиться",
    service: "Діагностика акумулятора і генератора",
    price: "від 150 грн",
    priceNote: "Акумулятор — від 150 грн, генератор — від 250 грн.",
    text: "Працюємо зі стартерами, генераторами та іншою автоелектрикою.",
  },
  {
    id: "aircon",
    phrase: "Кондиціонер не холодить",
    service: "Діагностика автокондиціонера",
    price: "від 350 грн",
    text: "Також заправка і ремонт автокондиціонерів.",
  },
  {
    id: "oil",
    phrase: "Час міняти оливу",
    service: "Заміна оливи та масляного фільтра",
    price: "0 грн за роботу",
    text: "Для нових клієнтів при першому заїзді, якщо олива й фільтр куплені в сервісі.",
    offerLink: true,
  },
  {
    id: "accident",
    phrase: "Після ДТП",
    service: "Кузовний ремонт будь-якої складності",
    price: "за телефоном",
    priceNote: "Вартість кузовних робіт уточнюйте за телефоном.",
    text: "Допомагаємо зі страхуванням.",
  },
];

export const serviceGroups = [
  "Діагностика",
  "ТО і заміна оливи",
  "Двигун і паливна система",
  "Ходова, гальма, кермо",
  "Трансмісія і зчеплення",
  "Автоелектрика",
  "Кондиціонер і клімат",
  "Вихлопна система",
  "Шиномонтаж і розвал-сходження",
  "Кузовний ремонт",
] as const;

// /price-sto, first screen (design/concept.md, U-R006).
export const prices = [
  { name: "Діагностика ходової", price: "600" },
  { name: "Компʼютерна діагностика", price: "600" },
  { name: "Заміна оливи в АКПП з фільтром", price: "1200" },
  { name: "Заміна охолоджувальної рідини", price: "400" },
  { name: "Заміна повітряного фільтра", price: "200" },
  { name: "Заміна паливного фільтра", price: "300" },
] as const;

// C-003, C-004. `note` only where the client's current homepage explains the item (no new facts):
// fixed prices — homepage text «всі роботи виконуються згідно з фіксованими цінами» (design/concept.md);
// diagnostics — C-004 «сучасне діагностичне обладнання». Items without a note are set smaller.
export interface TrustItem { title: string; note?: string; }
export const trust: TrustItem[] = [
  { title: "Фіксовані ціни", note: "Усі роботи виконуються згідно з фіксованими цінами сервісу." },
  { title: "Компʼютерна діагностика і стенди", note: "Сучасне діагностичне обладнання." },
  { title: "Офіційна гарантія на роботи" },
  { title: "Власний склад запчастин і витратних матеріалів" },
  { title: "Роботи за рекомендаціями заводу-виробника" },
  { title: "Знижки постійним клієнтам" },
];

// C-006, grouped by business_lines (Європа, Азія, Північна Америка)
export const brands = [
  { region: "Європа", list: ["Alfa Romeo", "Audi", "BMW", "Citroen", "Fiat", "Jaguar", "Land Rover", "Mercedes-Benz", "Opel", "Peugeot", "Porsche", "Renault", "Saab", "Seat", "Skoda", "Volkswagen", "Volvo"] },
  { region: "Азія", list: ["Acura", "Honda", "Hyundai", "Infiniti", "Kia", "Lexus", "Mazda", "Mitsubishi", "Nissan", "SsangYong", "Subaru", "Suzuki", "Toyota"] },
  { region: "Північна Америка", list: ["Cadillac", "Chevrolet", "Chrysler", "Dodge", "Ford", "Jeep"] },
] as const;

export const extra = [
  { name: "Передпродажна підготовка авто", note: "" },
  { name: "Допомога зі страхуванням", note: "" },
  { name: "Пошук і підбір запчастин", note: "Підбір за VIN-кодом — від 100 грн" },
  { name: "Прокат та оренда авто", note: "" },
] as const;
