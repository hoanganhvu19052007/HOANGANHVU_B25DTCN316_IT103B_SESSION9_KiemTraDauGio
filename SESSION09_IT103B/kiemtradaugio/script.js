let orders = [
  "Đơn hàng A",
  "Đơn hàng B",
  "Đơn hàng C",
  "Đơn hàng D",
  "Đơn hàng E",
];

let revenues = [1500, 2800, 1200, -500, 3200];

const checkRevenues = (revenues) => {
  for (let i = 0; i < revenues.length; i++) {
    if (revenues[i] > 0) {
      return true;
    } else {
      return false;
    }
  }
};
console.log(` Có đơn hàng âm:${checkRevenues(revenues)}`);

const checkQuantity = revenues.every((element) => element > 500);
console.log(` Tất cả trên 500: ${checkQuantity}`);

const netProfits = [];
let sum = 0;
for (let i = 0; i < revenues.length; i++) {
  sum = revenues[i] * 0.9;
  netProfits.push(sum);
}
console.log(netProfits);
