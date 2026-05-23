// ─── Flashcard Data ───
// High-quality starter vocabulary for Yoruba, Igbo, Hausa, and Nigerian Pidgin.

export const flashcardData = {
  Yoruba: [
    { english: "Good morning", translation: "Ẹ káàrọ̀", pronunciation: "eh KAH-roh", category: "Greetings", example: "Ẹ káàrọ̀, báwo ni?" },
    { english: "Good afternoon", translation: "Ẹ kú ọ̀sán", pronunciation: "eh koo OH-sahn", category: "Greetings", example: "Ẹ kú ọ̀sán, ṣé àlàáfíà ni?" },
    { english: "How are you?", translation: "Báwo ni?", pronunciation: "BAH-woh nee", category: "Greetings", example: "Báwo ni, ṣé ó dára?" },
    { english: "I am fine", translation: "Mo wà dáadáa", pronunciation: "moh wah DAH-DAH", category: "Greetings", example: "Mo wà dáadáa, ẹ ṣé." },
    { english: "Thank you", translation: "Ẹ ṣé", pronunciation: "eh SHEH", category: "Greetings", example: "Ẹ ṣé púpọ̀!" },
    { english: "Please", translation: "Ẹ jọ̀wọ́", pronunciation: "eh JOH-woh", category: "Greetings", example: "Ẹ jọ̀wọ́, ẹ ràn mí lọ́wọ́." },
    { english: "Water", translation: "Omi", pronunciation: "oh-MEE", category: "Food", example: "Mo fẹ́ mu omi." },
    { english: "Rice", translation: "Ìrẹsì", pronunciation: "ee-REH-see", category: "Food", example: "Ìrẹsì dùn gan." },
    { english: "Mother", translation: "Ìyá", pronunciation: "ee-YAH", category: "Family", example: "Ìyá mi dára." },
    { english: "Father", translation: "Bàbá", pronunciation: "BAH-bah", category: "Family", example: "Bàbá mi ti dé." },
    { english: "To eat", translation: "Jẹun", pronunciation: "JEH-oon", category: "Common Verbs", example: "Mo fẹ́ jẹun." },
    { english: "To love", translation: "Fẹ́ràn", pronunciation: "FEH-rahn", category: "Common Verbs", example: "Mo fẹ́ràn ẹ." }
  ],
  Igbo: [
    { english: "Good morning", translation: "Ụtụtụ ọma", pronunciation: "oo-TOO-too OH-mah", category: "Greetings", example: "Ụtụtụ ọma, kedụ?" },
    { english: "Good afternoon", translation: "Ehihie ọma", pronunciation: "eh-HEE-hee-eh OH-mah", category: "Greetings", example: "Ehihie ọma, ị nọ?" },
    { english: "How are you?", translation: "Kedụ?", pronunciation: "keh-DOO", category: "Greetings", example: "Kedụ ka ị mere?" },
    { english: "I am fine", translation: "Adị m mma", pronunciation: "ah-DEE mm MAH", category: "Greetings", example: "Adị m mma, daalụ." },
    { english: "Thank you", translation: "Daalụ", pronunciation: "DAH-loo", category: "Greetings", example: "Daalụ nke ukwuu!" },
    { english: "Please", translation: "Biko", pronunciation: "BEE-koh", category: "Greetings", example: "Biko, nyere m aka." },
    { english: "Water", translation: "Mmiri", pronunciation: "mm-MEE-ree", category: "Food", example: "Nye m mmiri." },
    { english: "Rice", translation: "Osikapa", pronunciation: "oh-SEE-kah-pah", category: "Food", example: "Osikapa dị mma." },
    { english: "Mother", translation: "Nne", pronunciation: "nn-NEH", category: "Family", example: "Nne m nọ n'ụlọ." },
    { english: "Father", translation: "Nna", pronunciation: "nn-NAH", category: "Family", example: "Nna m abịala." },
    { english: "To eat", translation: "Iri nri", pronunciation: "ee-REE nn-REE", category: "Common Verbs", example: "Achọrọ m iri nri." },
    { english: "To love", translation: "Ịhụnanya", pronunciation: "ee-HOO-nah-nyah", category: "Common Verbs", example: "Ahụrụ m gị n'anya." }
  ],
  Hausa: [
    { english: "Good morning", translation: "Ina kwana", pronunciation: "ee-NAH KWAH-nah", category: "Greetings", example: "Ina kwana, lafiya?" },
    { english: "Good afternoon", translation: "Ina wuni", pronunciation: "ee-NAH WOO-nee", category: "Greetings", example: "Ina wuni, kana lafiya?" },
    { english: "How are you?", translation: "Yaya dai?", pronunciation: "YAH-yah dye", category: "Greetings", example: "Yaya dai, lafiya lau?" },
    { english: "I am fine", translation: "Lafiya lau", pronunciation: "lah-FEE-yah LOW", category: "Greetings", example: "Lafiya lau, alhamdulillahi." },
    { english: "Thank you", translation: "Nagode", pronunciation: "nah-GOH-deh", category: "Greetings", example: "Nagode sosai!" },
    { english: "Please", translation: "Don Allah", pronunciation: "don AH-lah", category: "Greetings", example: "Don Allah, taimake ni." },
    { english: "Water", translation: "Ruwa", pronunciation: "ROO-wah", category: "Food", example: "Ina son ruwa." },
    { english: "Rice", translation: "Shinkafa", pronunciation: "sheen-KAH-fah", category: "Food", example: "Shinkafa ya yi dadi." },
    { english: "Mother", translation: "Mama / Uwa", pronunciation: "MAH-mah / OO-wah", category: "Family", example: "Mama tana gida." },
    { english: "Father", translation: "Baba / Uba", pronunciation: "BAH-bah / OO-bah", category: "Family", example: "Baba ya dawo." },
    { english: "To eat", translation: "Ci", pronunciation: "chee", category: "Common Verbs", example: "Ina son ci abinci." },
    { english: "To love", translation: "Ƙauna", pronunciation: "KOW-nah", category: "Common Verbs", example: "Ina ƙaunar ka." }
  ]
};

export function getCategories(language) {
  const cards = flashcardData[language] || [];
  return [...new Set(cards.map(c => c.category))];
}

export function getCards(language, category = null) {
  const cards = flashcardData[language] || [];
  if (category) return cards.filter(c => c.category === category);
  return cards;
}

export const languages = Object.keys(flashcardData);

export const languageMeta = {
  Yoruba: { icon: 'auto_stories', learners: '1.2k' },
  Igbo: { icon: 'g_translate', learners: '850' },
  Hausa: { icon: 'edit_note', learners: '980' },
};
