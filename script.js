// ข้อมูลชนิดผีเสื้อ: ถอดจาก Resources/ButterflyDefinitions ของเกม
const LEVELS = ["ง่าย", "ปานกลาง", "ยาก"];
const POINTS = ["100 / 85 / 70", "140 / 120 / 100", "180 / 155 / 130"];
const SPECIES = [
  { img: "polyura_eudamippus", th: "นวับยักษ์", en: "Great Nawab", sci: "Polyura eudamippus", lv: 0, tint: "#e9f1f5",
    look: "ปีกขาวครีม ขอบลายน้ำตาลเข้มกับฟ้าอมเทา มีหางยาวสองเส้นที่ปีกหลัง",
    fly: "บินช้าและเกาะพักบ่อย",
    tip: "ยืนดูสักจังหวะ พอมันเกาะพักค่อยครอบสวิงลงตรงตัว",
    fam: "Nymphalidae", home: "เอเชียตะวันออกเฉียงใต้ รวมถึงไทย" },
  { img: "danaus_plexippus", th: "โมนาร์ก", en: "Monarch Butterfly", sci: "Danaus plexippus", lv: 0, tint: "#ffe8cf",
    look: "ปีกส้มทั้งแผ่น มีเส้นปีกสีดำชัด ขอบดำมีจุดขาวเรียงตามขอบ",
    fly: "บินช้าและเกาะพักบ่อย",
    tip: "เหมาะกับการฝึกมือ รอให้เกาะพักแล้วเหวี่ยงผ่านตัวในระยะเอื้อม",
    fam: "Nymphalidae", home: "อเมริกาเหนือ อพยพไกลถึงเม็กซิโก" },
  { img: "hebomoia_glaucippe", th: "ปลายปีกส้มใหญ่", en: "Great Orange Tip", sci: "Hebomoia glaucippe", lv: 0, tint: "#dff3ea",
    look: "ปีกขาวขนาดใหญ่ มีสีส้มสดเฉพาะที่ปลายปีกคู่หน้า ไม่ได้ส้มทั้งปีกแบบโมนาร์ก",
    fly: "บินช้าและเกาะพักบ่อย",
    tip: "ดูปลายปีกให้เห็นแต้มส้มชัดก่อน แล้วจับตอนมันเกาะพัก",
    fam: "Pieridae", home: "เอเชียใต้และเอเชียตะวันออกเฉียงใต้ รวมถึงไทย" },
  { img: "morpho_amathonte", th: "บลูมอร์โฟ", en: "Blue Morpho", sci: "Morpho amathonte", lv: 1, tint: "#d8edff",
    look: "ปีกน้ำเงินเหลือบโลหะ ขอบดำ สีจะชัดหรือจางตามมุมที่มอง",
    fly: "สีวูบวาบตามมุมมอง ทำให้ตามด้วยสายตายาก",
    tip: "ถ้าสีน้ำเงินหายไป ให้ขยับตัวหามุมใหม่ แล้วเหวี่ยงตอนเห็นปีกชัด",
    fam: "Nymphalidae", home: "อเมริกาใต้" },
  { img: "ornithoptera_paradisea", th: "ปักษาสวรรค์", en: "Paradise Birdwing", sci: "Ornithoptera paradisea", lv: 1, tint: "#eaf6cf",
    look: "ปีกเขียวมรกตกับเหลืองตัดดำ ปีกหลังมีหางยาวเรียวคล้ายริบบิ้น",
    fly: "ร่อนอยู่ระดับกลางค่อนไปทางสูง",
    tip: "ไม่ต้องเอื้อมตามตอนมันอยู่สูง มองเส้นทางแล้วรอจังหวะร่อนต่ำ",
    fam: "Papilionidae", home: "นิวกินี" },
  { img: "papilio_paris", th: "หางติ่งแววเลือน", en: "Paris Peacock", sci: "Papilio paris", lv: 1, tint: "#d9f2ee",
    look: "ปีกหน้าเขียวเข้ม ปีกหลังมีแถบฟ้าอมเขียวเหลือบ จุดส้มเล็ก ๆ และหางสั้น",
    fly: "ว่องไว เปลี่ยนทิศกะทันหัน และหนีเมื่อคนขยับเร็ว",
    tip: "เดินเข้าใกล้ช้า ๆ ก่อน แล้วค่อยเร่งเฉพาะมือตอนเหวี่ยง",
    fam: "Papilionidae", home: "ป่าในเอเชีย" },
  { img: "troides_aeacus", th: "ถุงทอง", en: "Golden Birdwing", sci: "Troides aeacus", lv: 2, tint: "#fff0c2",
    look: "ปีกหน้าสีน้ำตาลทองลายเส้นดำ ปีกหลังสีเหลืองทองสดขอบดำ",
    fly: "มักบินสูง ถ้าในห้องมีดอกไม้จะถูกล่อให้ลงมาต่ำ",
    tip: "รอใกล้ดอกไม้ ถ้าไม่มีดอกไม้ ให้รอจังหวะที่มันบินลงต่ำ",
    fam: "Papilionidae", home: "เอเชียตะวันออกเฉียงใต้ รวมถึงไทย" },
  { img: "bhutan_glory", th: "สมิงเชียงดาว", en: "Bhutan Glory", sci: "Bhutanitis lidderdalii", lv: 2, tint: "#ece4f1",
    look: "ปีกเทาดำมีลายเส้นสีครีม ปีกหลังมีแต้มแดง จุดตาสีฟ้า และหางเรียวยาว",
    fly: "หายากและระวังตัว ร่อนลงต่ำเป็นจังหวะ",
    tip: "อย่ารีบเหวี่ยงตั้งแต่มันเริ่มลดระดับ รอให้ร่อนถึงระยะมือก่อน",
    fam: "Papilionidae", home: "ดอยหลวงเชียงดาว" },
];

const list = document.getElementById("species-list");
list.innerHTML = SPECIES.map((s, i) => `
  <article class="sp" data-lv="${s.lv}">
    <div class="sp-art" style="--tint:${s.tint}">
      <span class="lv l${s.lv}">${LEVELS[s.lv]}</span>
      <span class="no">${String(i + 1).padStart(2, "0")}</span>
      <img loading="lazy" src="media/species/${s.img}.webp" alt="ลายปีก${s.th}" width="900" height="900">
    </div>
    <div class="sp-body">
      <h3>${s.th}</h3>
      <p class="sp-sci">${s.sci} · ${s.en}</p>
      <dl>
        <dt>ดูตรงไหน</dt><dd>${s.look}</dd>
        <dt>บินยังไง</dt><dd>${s.fly}</dd>
        <dt>จับตอนไหน</dt><dd>${s.tip}</dd>
      </dl>
      <p class="sp-meta">คะแนน (ส่งตัวที่ 1 / 2 / 3): <b>${POINTS[s.lv]}</b><br>วงศ์ ${s.fam} · ถิ่นอาศัย: ${s.home}</p>
    </div>
  </article>`).join("");

const buttons = document.querySelectorAll(".filters button");
buttons.forEach(b => b.addEventListener("click", () => {
  buttons.forEach(x => x.classList.toggle("on", x === b));
  const f = b.dataset.f;
  list.querySelectorAll(".sp").forEach(c => { c.hidden = f !== "all" && c.dataset.lv !== f; });
}));

// hero: the featured butterfly cycles through the species; the button pauses flapping and cycling
const plate = document.querySelector(".plate"), wings = plate.querySelector(".wings"), cap = plate.querySelector("figcaption");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let feat = SPECIES.findIndex(s => s.img === "morpho_amathonte"); // same one as the markup
setInterval(() => {
  if (plate.classList.contains("paused") || still.matches || document.hidden) return;
  const s = SPECIES[feat = (feat + 1) % SPECIES.length], img = new Image();
  img.onload = () => {
    wings.classList.add("swap");
    setTimeout(() => {
      wings.style.setProperty("--img", `url(${img.src})`);
      cap.innerHTML = `<i lang="la">${s.sci}</i> <span>${s.th} · ${LEVELS[s.lv]}</span>`;
      wings.classList.remove("swap");
    }, 350);
  };
  img.src = `media/species/${s.img}.webp`;
}, 4500);
plate.querySelector(".pause").addEventListener("click", e => {
  e.currentTarget.setAttribute("aria-pressed", plate.classList.toggle("paused"));
});
