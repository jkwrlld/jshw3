const result = 5 + 5 + `5`;
console.log(result);

const email = "qwerty123@gmail.com";
const hasAtSymbol = email.includes("@");
console.log("Contains @ symbol:", hasAtSymbol);
console.log("Total number of characters:", email.length);

const My = "My";
const Name = "name";
const Is = "is";
const fullName = console.log(`${My} ${Name} ${Is} Viktor`);

const userName = prompt("Введіть ваше ім'я");
const pay = prompt("Введіть ваш рахунок");
alert("Дякуємо " + userName + "!" + " До сплати " + pay + " гривень");
