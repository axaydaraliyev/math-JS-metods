// filter
// // 1
// const number = [-3, 5, -1, 8, 0, -6];
// let musbat = number.filter((num) => num > 0);
// console.log(musbat);
// // 2
// const peoples = [
//   { name: "Ali", age: 17 },
//   { name: "Vali", age: 20 },
//   { name: "Hasan", age: 25 },
// ];
// let people = peoples.filter((arr) => arr.age > 18);
// console.log(people);
// 3
// const numbers = [1, 2, 3, 4, 5, 6];
// let number = numbers.filter((num) => num % 2 === 0);
// console.log(number);
// // 4
// const words = ["salom", "", "dunyo", ""];
// let result = words.filter((word) => word !== "");
// console.log(result);
// // 5
// const products = [
//   { name: "Olma", price: 50 },
//   { name: "Anor", price: 120 },
//   { name: "Banan", price: 200 }
// ];

// let result = products.filter((product) => product.price > 100);
// console.log(result);

// map
// 1
// const numbers1 = [1, 2, 3, 4];
// let squares = numbers1.map((num) => num * num);
// console.log(squares);

// // 2
// const names1 = ["ali", "vali", "hasan"];
// let upperNames = names1.map((name) => name.toUpperCase());
// console.log(upperNames);

// // 3
// const users = [
//   { name: "Ali", age: 20 },
//   { name: "Vali", age: 25 },
// ];
// let onlyNames = users.map((user) => user.name);
// console.log(onlyNames);

// // 4
// const numbers2 = [3, 6, 9];
// let doubled = numbers2.map((num) => num * 2);
// console.log(doubled);

// // 5
// const prices = [100, 250, 400];
// let pricesWithSom = prices.map((price) => price + " so'm");
// console.log(pricesWithSom);
// foreach
// // 1
// const numbers = [1, 2, 3];
// numbers.forEach((n) => {
//   console.log(n);
// });
// // 2
// const names = ["Ali", "Vali", "Hasan"];
// names.forEach((n) => {
//   console.log("Salom, " + n);
// });
// // 3
// const nums = [1, 2, 3, 4];
// let sum = 0;
// nums.forEach((n) => {
//   sum += n;
// });
// console.log(sum);
// // 4
// const words = ["hi", "salom", "world"];
// words.forEach((w) => {
//   console.log(w.length);
// });
// // 5
// const products = [{ name: "Olma" }, { name: "Anor" }];
// products.forEach((p) => {
//   console.log(p.name);
// });
// reduce
// 1
// const numbers = [1, 2, 3, 4];
// let sum = numbers.reduce((a, b) => a + b, 0);
// console.log(sum);
// // 2
// const nums = [5, 9, 1, 7];
// let max = nums.reduce((a, b) => a > b ? a : b);
// console.log(max);
// // 3
// const words = ["Salom", "dunyo"];
// let sentence = words.reduce((a, b) => a + " " + b);
// console.log(sentence);
// // 4
// const values = [2, 3, 4];
// let product = values.reduce((a, b) => a * b, 1);
// console.log(product);
// // 5
// const users = [{ age: 20 }, { age: 25 }, { age: 30 }];
// let totalAge = users.reduce((a, b) => a + b.age, 0);
// console.log(totalAge);
// find
// 1
// const nums = [1, 3, 5, 6, 7];
// let firstEven = nums.find((n) => n % 2 === 0);
// console.log(firstEven);
// // 2
// const people = [
//   { name: "Ali", age: 16 },
//   { name: "Vali", age: 19 },
// ];
// let adult = people.find((p) => p.age > 18);
// console.log(adult);
// // 3
// const numbers = [5, 2, -3, 7];
// let firstNegative = numbers.find((n) => n < 0);
// console.log(firstNegative);
// // 4
// const names = ["Ali", "Vali", "Hasan"];
// let vali = names.find((n) => n === "Vali");
// console.log(vali);
// // 5
// const products = [
//   { name: "Olma", price: 100 },
//   { name: "Anor", price: 250 },
// ];
// let expensive = products.find((p) => p.price > 200);
// console.log(expensive);
// findIndex 
// 1
// const nums = [1, 3, 5, 6, 7]
// let firstEvenIndex = nums.findIndex(n => n % 2 === 0)
// console.log(firstEvenIndex)
// // 2
// const people = [{name:"Ali",age:16},{name:"Vali",age:19}]
// let adultIndex = people.findIndex(p => p.age > 18)
// console.log(adultIndex)
// // 3
// const numbers = [4, -2, 6, -5]
// let firstNegativeIndex = numbers.findIndex(n => n < 0)
// console.log(firstNegativeIndex)
// // 4
// const names = ["Ali", "Vali", "Hasan"]
// let hasanIndex = names.findIndex(n => n === "Hasan")
// console.log(hasanIndex)
// // 5
// const products = [{name:"Olma",price:50},{name:"Anor",price:120}]
// let expensiveIndex = products.findIndex(p => p.price > 100)
// console.log(expensiveIndex)
// some 
// 1
// const nums = [1, 3, 5, 7, 8]
// let hasEven = nums.some(n => n % 2 === 0)
// console.log(hasEven)

// // 2
// const students = [{name:"Ali",age:16},{name:"Vali",age:20}]
// let hasAdult = students.some(s => s.age > 18)
// console.log(hasAdult)

// // 3
// const numbers = [3, 5, -2, 7]
// let hasNegative = numbers.some(n => n < 0)
// console.log(hasNegative)

// // 4
// const words = ["salom", "", "dunyo"]
// let hasEmpty = words.some(w => w === "")
// console.log(hasEmpty)

// // 5
// const products = [{name:"Olma",price:100},{name:"Anor",price:120}]
// let hasExpensive = products.some(p => p.price > 500)
// console.log(hasExpensive)
// every 
// 1
// const nums = [1, 2, 3, 4]
// let allPositive = nums.every(n => n > 0)
// console.log(allPositive)

// // 2
// const users = [{age:20},{age:25},{age:17}]
// let allAdults = users.every(u => u.age > 18)
// console.log(allAdults)

// // 3
// const numbers = [2, 4, 6, 8]
// let allEven = numbers.every(n => n % 2 === 0)
// console.log(allEven)

// // 4
// const words = ["salom", "hi", "ok"]
// let allNotEmpty = words.every(w => w !== "")
// console.log(allNotEmpty)

// // 5
// const products = [{price:100},{price:150},{price:40}]
// let allExpensive = products.every(p => p.price > 50)
// console.log(allExpensive)


