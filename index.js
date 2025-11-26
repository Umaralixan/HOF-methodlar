//  1 masala
// function count(matn) {
//     return matn.split('a').length - 1
// } console.log(count("Umarali"))

// 2 masala
// function count(matn) {
//   return matn.replace(/^\s+|\s+$/g, '');
// } console.log(count("   Umarali   "));

// 3 masala
// function count(matn) {
//     return matn.split('').reverse().join('')
// } console.log(count("Umarali"));

// 4 masala
// let soz = " Bu to'rtinchi masala ";
// console.log(soz.trim().split(/\s+/).length); // 5

// 5 masala
// function Symbol(matn) {
//     return matn.includes('@')
// } console.log(Symbol("umaralixtreme@gmail.com"))
// console.log(Symbol("Umarali"));

// 6 masala
// function lastName(fulName) {
//     return fulName[0].toUpperCase() + ". " + fulName.split(' ') [1]
// } console.log(lastName("Ali Valiyev"));

// 7 masala
// function count(son) {
//     return parseInt(son)
// } console.log(count("150px"));

// 8 masala
// function count(son) {
//     return parseFloat(son);
// } console.log(count("12.5kg"));

// 9 masala
// function count(a, b) {
//     return +(a + b).toFixed(10)
// } console.log(count(0.1, 0.2))

// 10 masala
// function count(son) {
//     return Number.isInteger(son)
// } console.log(count(4));

// 11 masala
// function count(value) {
//     return Number(value)
// } console.log(count("50")); console.log(count("salom"));

// 12 masala
// function Number(son) {
//   return son.toString(2) + ', ' + son.toString(8) + ', ' + son.toString(16);
// } console.log(Number(25));

// 13 masala
// let person = { name: "Umarali", age: 19, manzil: "Tashkent" };
// console.log(Object.keys(person));

// 14 masala
// let person = { name: "Umarali", age: 25, city: "Tashkent" };
// console.log(Object.values(person));

// 15 masala
// let person = { name: "Umarali", age: 25, city: "Tashkent" };
// console.log(Object.entries(person));

// 16 masala
// let obj1 = { a: 1 };
// let obj2 = { b: 2 };
// console.log({ ...obj1, ...obj2 });

// 17 masala
// function isFrozen(obj) {
//   return Object.isFrozen(obj);
// }
// let user = { name: "Umarali" };
// Object.freeze(user);
// console.log(isFrozen(user));

// 19 masala
// const arr = [1, 2, 3];
// arr.push(4);
// console.log(arr);

// 20 masala
// function count(arr) {
//   return Math.max(...arr);
// } console.log(count([3, 7, 2, 10, 5]));

// 21 masala
// function count(arr) {
//   return arr.filter(n => n > 0);
// } console.log(count([-3, 5, 0, 8, -2, 4]));

// 22 masala
// function count(arr) {
//   return arr.map(n => n * 2);
// } console.log(count([1, 2, 3, 4]));

// 23 masala
// function count(arr) {
//   return arr.reduce((son, n) => son + n, 0);
// } console.log(count([1, 2, 3, 4]));

// 24 masala
// function count(arr1, arr2) {
//   return arr1.concat(arr2);
// } console.log(count([1, 2], [3, 4]));

// 25 masala
// function Array(arr) {
//   return arr.reduce((son, n) => [n, ...son], []);
// } console.log(Array([1, 2, 3, 4]));

// 26 masala
// let arr = [1, 2, 3, 4];
// console.log(arr.includes(3));
// console.log(arr.includes(5));

// 27 masala
// const numbers1 = [3, 6, 10, 5, 8, 11, 4];
// let sumEvenSquares = 0;
// numbers1.forEach((num) => {
//   if (num % 2 === 0) {
//     sumEvenSquares += num * num; }
// }); console.log(sumEvenSquares);

// 28 masala
// const students1 = [
//   { name: "Ali", scores: [5, 4, 4] },
//   { name: "Laylo", scores: [3, 5, 4] },
//   { name: "Javlon", scores: [2, 3, 3, 4] },
// ];
// students1.forEach((s) => {
//   let son = 0;
//   s.scores.forEach((x) => (son += x));
//   console.log(s.name, son / s.scores.length);
// });

// 29 masala
// const transactions = [
//   { type: "income", amount: 1500000 },
//   { type: "expense", amount: 450000 },
//   { type: "income", amount: 200000 },
//   { type: "expense", amount: 300000 },
// ]; let balance = 0;
// transactions.forEach((son) => {
//   if (son.type === "income") balance += son.amount;
//   else balance -= son.amount;
// }); console.log(balance);

// 30 masala
// const fullNames = ["Ali Karimov", "Laylo Usmonova", "Javlon Bekmurodov"];
// const result = fullNames.map((name) => {
//   const [first, last] = name.split(" ");
//   return {
//     firstName: first,
//     lastName: last,
//     short: `${first[0]}.${last[0]}.`,
//   };
// }); console.log(result);

// 31 masala
// const prices = [12000, 35000, 500, 987654];
// const result = prices.map(
//   (p) =>
//     p
//       .toString()
//       .replace(/(?=(\d{3})+$)/g, " ")
//       .trim() + " sum"
// ); console.log(result);

// 33 masala
// const products = [
//   { name: "Qalam", price: 5000, inStock: true },
//   { name: "Daftar", price: 21000, inStock: false },
//   { name: "Sumka", price: 99000, inStock: true },
//   { name: "Noutbuk", price: 550000, inStock: true },
// ];
// const arzon = products.filter((p) => p.price < 10000 && p.inStock);
// console.log(arzon);

// 34 masala
// const matn = ["Salom", "dunyo", "Aziza", "Kitob", "olma", "Maktab", "Uy"];
// const natija = matn.filter((w) => w.length > 5 && w[0] === w[0].toUpperCase());
// console.log(natija);

