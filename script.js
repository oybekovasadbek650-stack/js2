let ism = prompt("Ismingizni kiriting");
let yosh = +prompt("Yoshingizni kiriting");

console.log("Mening ismim " + ism);

if (isNaN(yosh)) {
    console.log("Men NaN yoshdaman");
} else {
    console.log("Men " + yosh + " yoshdaman");
}

let javob1 = +prompt("Misol 1:  6 + 3 = ?");
let javob2 = +prompt("Misol 2: 20 - 5 = ?");
let javob3 = +prompt("Misol 3: 15 * 2 = ?");
let javob4 = +prompt("Misol 4:  8 / 4 = ?");
let javob5 = +prompt("Misol 5: 10 % 3 = ?");

console.log("Misol 1:  6 + 3 = 9  Sizning javob " + javob1);
console.log("Misol 2: 20 - 5 = 15 Sizning javob " + javob2);
console.log("Misol 3: 15 * 2 = 30 Sizning javob " + javob3);
console.log("Misol 4:  8 / 4 = 2  Sizning javob " + javob4);
console.log("Misol 5: 10 % 3 = 1  Sizning javob " + javob5);

alert("Natijangizni console da ko'ring!");