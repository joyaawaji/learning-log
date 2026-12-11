// 1. 関数を作る（function 宣言）
function greet(name) {
    console.log(`${name}様、ご予約ありがとうございます`);
}

greet("山田");
greet("佐藤");

// 2. 値を返す関数（return）
function calcPriceWithTax(price) {
    const taxRate = 0.1;
    return Math.round(price * (1 + taxRate));
}

const cutPrice = calcPriceWithTax(4500);
console.log(`カット（税込） :${cutPrice}円`);
console.log(`カラー（税込） :${calcPriceWithTax(7800)}円`);

console.log(2980 * 1.1);
console.log(calcPriceWithTax(2980));

// 3. アロー関数
const isOpenHour = (hour) => {
    return hour >= 10 && hour < 20;
};

console.log("9時は営業時間内？", isOpenHour(9));
console.log("10時は営業時間内？", isOpenHour(10));

// 4. 1行で書けるアロー関数
const formatSlot = (hour) => `${hour}:00`;

console.log(formatSlot(13));

// 5. 引数が2つの関数
const calcEndHour = (startHour, durationHours) => startHour + durationHours;
console.log(`10時開始・2時間なら、終了は${calcEndHour(10, 2)}時`);

// 6. 改造コード
const isBreakHour = (hour) => hour === 12;

const openHour = 10;
const closeHour = 14;

for (let h = openHour; h < closeHour; h++) {
    if (isBreakHour(h)) {
        console.log(`${formatSlot(h)} は休憩`);
    } else {
        console.log(`${formatSlot(h)} の枠`);
    }
}
