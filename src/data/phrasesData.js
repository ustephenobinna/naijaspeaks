// ─── Phrases Data ───
// Preloaded everyday expressions organized by category.

export const phrasesData = {
  Greetings: [
    { text: "Kedu?", translation: "How are you?", language: "Igbo" },
    { text: "Bawo ni?", translation: "How are things?", language: "Yoruba" },
    { text: "Ina kwana?", translation: "Good morning.", language: "Hausa" },
    { text: "A dọla?", translation: "Good morning.", language: "Yoruba" },
    { text: "Ibọla?", translation: "Good afternoon.", language: "Yoruba" },
    { text: "Kedụ ka ọ dị?", translation: "How is it going?", language: "Igbo" },
    { text: "Lafiya lau.", translation: "I am fine / peace only.", language: "Hausa" }
  ],
  Market: [
    { text: "Ego ole?", translation: "How much money?", language: "Igbo" },
    { text: "Eló ni?", translation: "How much?", language: "Yoruba" },
    { text: "Guda nawa ne?", translation: "How much for one?", language: "Hausa" },
    { text: "Biko, gbadata ọnụ ya.", translation: "Please, reduce the price.", language: "Igbo" },
    { text: "Dínwó ẹ jọ̀wọ́.", translation: "Reduce the price, please.", language: "Yoruba" },
    { text: "Rage kudin mana.", translation: "Reduce the money (price) please.", language: "Hausa" }
  ],
  Travel: [
    { text: "Ebe a bụ ebe a?", translation: "Where is this place?", language: "Igbo" },
    { text: "Nibo ni ibi yí wà?", translation: "Where is this place?", language: "Yoruba" },
    { text: "Ina ne wannan wuri?", translation: "Where is this place?", language: "Hausa" },
    { text: "Biko mechie ụzọ.", translation: "Please close the door.", language: "Igbo" },
    { text: "Jọ̀wọ́ tìlekùn.", translation: "Please close the door.", language: "Yoruba" },
    { text: "Tsaya anan.", translation: "Stop here.", language: "Hausa" }
  ],
  Family: [
    { text: "Nne m ka ọ bụ.", translation: "She is my mother.", language: "Igbo" },
    { text: "Ìyá mi nìyí.", translation: "This is my mother.", language: "Yoruba" },
    { text: "Mahaifiya ta ce.", translation: "She is my mother.", language: "Hausa" },
    { text: "Nna m ka ọ bụ.", translation: "He is my father.", language: "Igbo" },
    { text: "Bàbá mi nìyí.", translation: "This is my father.", language: "Yoruba" },
    { text: "Mahaifi na ne.", translation: "He is my father.", language: "Hausa" }
  ]
};

export const categoriesMeta = {
  Greetings: { count: 7, icon: 'handshake', colorClass: 'bg-primary text-on-primary' },
  Market: { count: 6, icon: 'shopping_basket', colorClass: 'bg-secondary-container text-primary border border-outline-variant' },
  Travel: { count: 6, icon: 'commute', colorClass: 'bg-white border border-outline-variant text-secondary' },
  Family: { count: 6, icon: 'diversity_3', colorClass: 'bg-white border border-outline-variant text-tertiary' }
};
