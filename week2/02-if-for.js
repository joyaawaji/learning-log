// 1. if文：条件によって処理を分ける
const isAvailable = true;

if (isAvailable) {
    console.log("予約できます");
} else {
    console.log("満席です");
}

// 2. 比較演算子と else if
const price = 4500;

if (price >= 5000) {
    console.log("高めのメニューです");
} else if (price >= 3000) {
    console.log("標準のメニューです");
} else {
    console.log("お手頃なメニューです");
}

// 3. 文字列の比較は === を使う
const reservationStatus = "cancelled";

if (reservationStatus === "cancelled") {
    console.log("この予約はキャンセル済みです");
}

// 4. かつ（&&）
const hour = 19;
const isOpenHour = hour >= 10 && hour < 20;
console.log(`${hour}時は営業時間内？`, isOpenHour);

// 5. for文：決まった回数だけ繰り返す
for (let i = 1; i <= 4; i++) {
    console.log(`${i}件目の予約を処理しました`);
}

// 6. 営業時間の予約枠を作る
const openHour = 10;
const closeHour = 14;

for (let h = openHour; h < closeHour; h++) {
    if (h === 12) {
        console.log(`${h}:00 は休憩`);
    } else if (h) {
        console.log(`${h}:00 の枠`);
    }
}