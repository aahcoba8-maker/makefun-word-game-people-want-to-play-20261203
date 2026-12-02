// words.js — the word bank of Syllable Storm.
//
// Every entry is one everyday English word, written out by hand and split
// into the syllables a player hears when they say it. The drop engine rains
// one word's syllables at a time, so every word in this list can always be
// built from the pieces on screen. Only words of two or three syllables are
// listed: a one-syllable word would arrive as a single tile and skip the
// building twist entirely.
//
// Format: [word, syllable, syllable, ...] — the syllables joined together
// spell the word exactly, which is also how the game validates a guess.

export const WORD_LIST = [
  ["thunder", "thun", "der"],
  ["puzzle", "puz", "zle"],
  ["rocket", "rock", "et"],
  ["garden", "gar", "den"],
  ["silver", "sil", "ver"],
  ["planet", "plan", "et"],
  ["monkey", "mon", "key"],
  ["basket", "bas", "ket"],
  ["candle", "can", "dle"],
  ["tiger", "ti", "ger"],
  ["apple", "ap", "ple"],
  ["guitar", "gui", "tar"],
  ["pirate", "pi", "rate"],
  ["dragon", "drag", "on"],
  ["castle", "cas", "tle"],
  ["window", "win", "dow"],
  ["pencil", "pen", "cil"],
  ["river", "riv", "er"],
  ["sunset", "sun", "set"],
  ["rainbow", "rain", "bow"],
  ["cookie", "cook", "ie"],
  ["turtle", "tur", "tle"],
  ["rabbit", "rab", "bit"],
  ["jungle", "jun", "gle"],
  ["magnet", "mag", "net"],
  ["ladder", "lad", "der"],
  ["pillow", "pil", "low"],
  ["bubble", "bub", "ble"],
  ["forest", "for", "est"],
  ["island", "is", "land"],
  ["lemon", "lem", "on"],
  ["melon", "mel", "on"],
  ["spider", "spi", "der"],
  ["wizard", "wiz", "ard"],
  ["anchor", "an", "chor"],
  ["blanket", "blan", "ket"],
  ["button", "but", "ton"],
  ["circus", "cir", "cus"],
  ["coffee", "cof", "fee"],
  ["comet", "com", "et"],
  ["coral", "cor", "al"],
  ["cotton", "cot", "ton"],
  ["crater", "cra", "ter"],
  ["danger", "dan", "ger"],
  ["desert", "des", "ert"],
  ["diamond", "dia", "mond"],
  ["dinner", "din", "ner"],
  ["doctor", "doc", "tor"],
  ["dolphin", "dol", "phin"],
  ["donut", "do", "nut"],
  ["eagle", "ea", "gle"],
  ["engine", "en", "gine"],
  ["feather", "feath", "er"],
  ["finger", "fin", "ger"],
  ["flower", "flow", "er"],
  ["fossil", "fos", "sil"],
  ["frozen", "fro", "zen"],
  ["ginger", "gin", "ger"],
  ["giraffe", "gi", "raffe"],
  ["glacier", "gla", "cier"],
  ["hammer", "ham", "mer"],
  ["happy", "hap", "py"],
  ["harbor", "har", "bor"],
  ["helmet", "hel", "met"],
  ["hidden", "hid", "den"],
  ["hockey", "hock", "ey"],
  ["honey", "hon", "ey"],
  ["jacket", "jack", "et"],
  ["jelly", "jel", "ly"],
  ["kitten", "kit", "ten"],
  ["lantern", "lan", "tern"],
  ["laptop", "lap", "top"],
  ["lesson", "les", "son"],
  ["letter", "let", "ter"],
  ["lion", "li", "on"],
  ["liquid", "liq", "uid"],
  ["lizard", "liz", "ard"],
  ["lobster", "lob", "ster"],
  ["mango", "man", "go"],
  ["marble", "mar", "ble"],
  ["market", "mar", "ket"],
  ["meadow", "mead", "ow"],
  ["medal", "med", "al"],
  ["mirror", "mir", "ror"],
  ["monster", "mon", "ster"],
  ["morning", "morn", "ing"],
  ["mountain", "moun", "tain"],
  ["music", "mu", "sic"],
  ["needle", "nee", "dle"],
  ["noodle", "noo", "dle"],
  ["ocean", "o", "cean"],
  ["onion", "on", "ion"],
  ["orange", "or", "ange"],
  ["ostrich", "os", "trich"],
  ["panda", "pan", "da"],
  ["paper", "pa", "per"],
  ["parrot", "par", "rot"],
  ["pasta", "pas", "ta"],
  ["peanut", "pea", "nut"],
  ["penguin", "pen", "guin"],
  ["pepper", "pep", "per"],
  ["pickle", "pick", "le"],
  ["picnic", "pic", "nic"],
  ["pilot", "pi", "lot"],
  ["pizza", "piz", "za"],
  ["pocket", "pock", "et"],
  ["popcorn", "pop", "corn"],
  ["poster", "post", "er"],
  ["pumpkin", "pump", "kin"],
  ["puppy", "pup", "py"],
  ["purple", "pur", "ple"],
  ["radio", "ra", "di", "o"],
  ["raven", "ra", "ven"],
  ["ribbon", "rib", "bon"],
  ["robot", "ro", "bot"],
  ["roller", "roll", "er"],
  ["saddle", "sad", "dle"],
  ["salmon", "sal", "mon"],
  ["sandal", "san", "dal"],
  ["sandwich", "sand", "wich"],
  ["science", "sci", "ence"],
  ["scooter", "scoot", "er"],
  ["season", "sea", "son"],
  ["secret", "se", "cret"],
  ["shadow", "shad", "ow"],
  ["shoulder", "shoul", "der"],
  ["soccer", "soc", "cer"],
  ["solar", "so", "lar"],
  ["squirrel", "squir", "rel"],
  ["stable", "sta", "ble"],
  ["station", "sta", "tion"],
  ["statue", "stat", "ue"],
  ["strawberry", "straw", "ber", "ry"],
  ["summer", "sum", "mer"],
  ["sweater", "sweat", "er"],
  ["table", "ta", "ble"],
  ["taco", "ta", "co"],
  ["teacher", "teach", "er"],
  ["temple", "tem", "ple"],
  ["tennis", "ten", "nis"],
  ["timber", "tim", "ber"],
  ["tornado", "tor", "na", "do"],
  ["tower", "tow", "er"],
  ["treasure", "treas", "ure"],
  ["trumpet", "trum", "pet"],
  ["tunnel", "tun", "nel"],
  ["uncle", "un", "cle"],
  ["valley", "val", "ley"],
  ["vampire", "vam", "pire"],
  ["vanilla", "va", "nil", "la"],
  ["velvet", "vel", "vet"],
  ["volcano", "vol", "ca", "no"],
  ["waffle", "waf", "fle"],
  ["wagon", "wag", "on"],
  ["wallet", "wal", "let"],
  ["walnut", "wal", "nut"],
  ["water", "wa", "ter"],
  ["weather", "weath", "er"],
  ["whisper", "whis", "per"],
  ["whistle", "whis", "tle"],
  ["winter", "win", "ter"],
  ["wonder", "won", "der"],
  ["worker", "work", "er"],
  ["yellow", "yel", "low"],
  ["zebra", "ze", "bra"],
  ["zipper", "zip", "per"],
  ["horizon", "ho", "ri", "zon"],
  ["meteor", "me", "te", "or"],
  ["piano", "pi", "a", "no"],
  ["potato", "po", "ta", "to"],
  ["tomato", "to", "ma", "to"],
];

// Fast lookup: the set of every word a player may spell.
export const WORD_SET = new Set(WORD_LIST.map(([word]) => word));

// The syllable pieces of one bank word, in their spoken order.
export function syllablesOf(word) {
  const entry = WORD_LIST.find(([w]) => w === word);
  return entry ? entry.slice(1) : [];
}

// True when the joined pieces spell a word from the bank.
export function isBankWord(text) {
  return WORD_SET.has(text.toLowerCase());
}

// One bank word at random, never the one just used.
export function randomWord(exceptWord = "") {
  let word = exceptWord;
  while (word === exceptWord) {
    word = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)][0];
  }
  return word;
}

// A word's syllables in a shuffled order, so the pieces arrive mixed and
// the player must sort them out by ear and by eye.
export function shuffledParts(word) {
  const parts = syllablesOf(word);
  for (let i = parts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [parts[i], parts[j]] = [parts[j], parts[i]];
  }
  return parts;
}
