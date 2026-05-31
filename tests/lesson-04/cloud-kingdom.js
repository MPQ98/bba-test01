let playerName = 'Mario';
let currentLives = 3;

const lvl1Coins = 25;
const lvl2Coins = 30;
const lvl3Coins = 45;

let sumCoins = lvl1Coins + lvl2Coins + lvl3Coins; // Tính tổng số coin của cả 3 level
let averageCoins = sumCoins / 3; // Tính số coin trung bình của mỗi level
let remainingCoins = sumCoins % 3; // Tính số coin dư khi chia 3

console.log(`Số coin dư khi chia tổng số coin cho 3 là ${remainingCoins}`);



