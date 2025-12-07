// 1. MAP
const flags = [true, false, true, true, false];
const flagsResult = flags.map(flag => flag ? "Да" : "Нет");
console.log("Флаги:", flagsResult);

// 2)
const ages = [21, 18, 17, 16, 28, 33, 15, 26];
const agesResult = ages.map(age => age >= 18 ? `Welcome (${age})` : "NO❌");
console.log("Возраст:", agesResult);

// 3)
const fahrenheit = [32, 50, 68, 86];
const celsius = fahrenheit.map(f => (f - 32) * 5/9);
console.log("Цельсий:", celsius);

// 4)
const cards = [
  "4111 1111 1111 1111",
  "4012 8888 8888 1881",
  "5555 5555 5555 4444",
  "5105 1051 0510 5100",
  "6011 0009 9013 9424",
  "3530 1113 3330 0000",
  "6200 0000 0000 0005",
  "6759 6498 2643 8453"
];

const maskedCards = cards.map(num => {
  const clear = num.replace(/ /g, '');      
  const lastTwo = clear.slice(-2);         
  return `${clear.slice(0, 4)} **** **** **${lastTwo}`;
});

console.log("Карты:", maskedCards);

//filter
// 1)только gmail
const emails = ["john@gmail.com", "sara@yahoo.com", "mike@gmail.com", "anna@outlook.com"];
const gmailOnly = emails.filter(mail => mail.endsWith("@gmail.com"));
console.log("Gmail:", gmailOnly);

// 2)только номера с 01
const numbers = ["01KG123FDA", "02KG321FDA", "04KG645HDH", "01KG653TYD", "09KG763GTR"];
const bishkek = numbers.filter(num => num.startsWith("01"));
console.log("Бишкек номера:", bishkek);


//REDUCE

// 1) Сумма баллов
const points = [9, 10, 7, 9, 8, 7, 9, 10];
const totalPoints = points.reduce((sum, p) => sum + p, 0);
console.log("Сумма баллов:", totalPoints);

// 2) Самый старший возраст
const ages2 = [14, 45, 12, 47, 69, 25, 89, 1];
const oldest = ages2.reduce((max, age) => age > max ? age : max);
console.log("Самый старший:", oldest);
