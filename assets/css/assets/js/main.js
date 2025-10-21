// Mobile menu
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
if (hamburger && menu) {
  hamburger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Daily Verse Rotator (edit or add your own!)
const verses = [
  { ref: "Psalm 119:105", text: "Your word is a lamp to my feet and a light to my path." },
  { ref: "Proverbs 22:6", text: "Train up a child in the way he should go; even when he is old he will not depart from it." },
  { ref: "Colossians 3:23", text: "Whatever you do, work heartily, as for the Lord and not for men." },
  { ref: "Philippians 4:8", text: "Whatever is true, honorable, just, pure, lovely, commendable... think about these things." },
  { ref: "1 Corinthians 10:31", text: "Whatever you do, do all to the glory of God." }
];

function pickDaily(arr) {
  const d = new Date();
  const idx = (d.getFullYear() * 1000 + d.getMonth() * 100 + d.getDate()) % arr.length;
  return arr[idx];
}

const verse = pickDaily(verses);
const verseRef = document.getElementById('verseRef');
const verseText = document.getElementById('verseText');
if (verseRef && verseText) {
  verseRef.textContent = verse.ref;
  verseText.textContent = verse.text;
}
