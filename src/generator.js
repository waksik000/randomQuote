const quotes = [
    {
        text: "Жизнь — это то, что происходит с тобой, пока ты строишь другие планы.",
        author: "Джон Леннон"
    },
    {
        text: "Единственный способ делать великие дела — любить то, что ты делаешь.",
        author: "Стив Джобс"
    },
    {
        text: "Будущее принадлежит тем, кто верит в красоту своей мечты.",
        author: "Элеонора Рузвельт"
    },
    {
        text: "Успех — это способность идти от неудачи к неудаче, не теряя энтузиазма.",
        author: "Уинстон Черчилль"
    },
    {
        text: "Ваше время ограничено, не тратьте его, живя чужой жизнью.",
        author: "Стив Джобс"
    },
    {
        text: "Самое главное — верить в себя и идти вперёд.",
        author: "Коко Шанель"
    }
];

let previousIndex = -1;


export function getRandomQuote() {
  let randomIndex = Math.floor(Math.random() * quotes.length)


  while (randomIndex === previousIndex) {
    randomIndex = Math.floor(Math.random() * quotes.length)
  }

  previousIndex = randomIndex

  return quotes[randomIndex]
}
