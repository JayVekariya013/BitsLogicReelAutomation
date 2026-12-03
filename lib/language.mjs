// Guard: narration and titles must be Roman Hinglish (Hindi sentences, English words allowed).
// A Hindi voice reading a plain English script is only caught by ear, so check it in code.
// Counts everyday grammar words; names and loan words ("arrow", "serial") count for neither side.
// Words that exist in both languages ("to", "the", "is", "he", "main") are left out on purpose.
const HINDI = new Set(("hai hain ho hoga hogi tha thi thhe ka ki ke ko se mein par pe aur ya nahi nahin mat na " +
  "yeh ye woh wo is_ iss us uss unhe unhone use uska uski unka unki inka kya kyun kyon kaise kaun kab kahan " +
  "ek bhi hi toh jab tab phir lekin magar kyunki agar tum tumhe tumhara aap aapko hum mera meri apna apni apne " +
  "gaya gayi gaye hua hui hue raha rahi rahe kar karo karta karte karti kiya diya diye liya sakta sakte sakti " +
  "wala wali wale sirf bas ab aaj yahan wahan saath bina baad pehle liye koi kuch sab dekho socho suno").split(" "));
const ENGLISH = new Set(("and are was were of you your you're his her their its it's that's this these those " +
  "with for from but not what why how who when where will won't can't don't doesn't didn't isn't has have had " +
  "she they them then than there here be been being does did would could should into onto about because").split(" "));

const tokens = (line) => String(line).replace(/\[[^|\]]*\|([^\]]+)\]/g, "$1").toLowerCase().replace(/’/g, "'").match(/[a-zāīūṛṃśṣḥ']+/g) || [];

export function languageProblems(lines) {
  let hindi = 0, english = 0;
  const bad = [];
  lines.forEach((line, i) => {
    const t = tokens(line);
    const h = t.filter((w) => HINDI.has(w)).length, e = t.filter((w) => ENGLISH.has(w) || w === "the").length;
    hindi += h; english += e;
    if (h === 0 && e >= 2) bad.push(`line ${i} is English: "${line}"`);
    if (/[ऀ-ॿ]/.test(line)) bad.push(`line ${i} uses Devanagari, write it in Roman letters: "${line}"`);
  });
  if (hindi < english * 1.5) bad.unshift(`the script reads as English (${hindi} Hindi grammar words vs ${english} English ones)`);
  return bad;
}
