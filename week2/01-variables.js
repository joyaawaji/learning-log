// 1. const と let
const shopName = "Salon Joya";
let reservationCount = 0;

reservationCount = reservationCount + 1;
console.log(shopName, "の予約数", reservationCount);

// 2. 基本の3つの型
const menuName = "カット";
const price = 4500;
const durationMin = 60;
const isAvailable = true;

console.log(typeof menuName);
console.log(typeof price);
console.log(typeof durationMin);
console.log(typeof isAvailable);

// 3. テンプレートリテラル
console.log(`${menuName}は${price}円・${durationMin}分です`);

// 4. 計算
const taxRate = 0.1;
const priceWithTax = price * (1 + taxRate);
console.log(`税込:${priceWithTax}円`);

console.log(0.1 + 0.2);
 