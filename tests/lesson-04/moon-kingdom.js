/*Bài 1: Tạo hàm createCharacters:
● Khai báo mảng các object: characters có các thuộc tính: name, level, health.
● Sử dụng hàm map để tạo ra mảng mới: charactersPowerUp:
○ thuộc tính name: UPPERCASE của name gốc
○ level: x2 của level gốc
○ health: x3 của health gốc
● Sử dụng hàm filter để lọc ra các phần tử có chỉ số health > 1000. Đặt tên
mảng mới lọc được này là “possibleWinners”*/
function createCharacters() {
    const characters = [
        {
            name: 'Tony0',
            level: 10,
            health: 150,
        },
        {
            name: 'Tony1',
            level: 15,
            health: 300,
        },
        {
            name: 'Tony2',
            level: 20,
            health: 600,
        },
    ];
    const charactersPowerUp = characters.map((num) => ({
        name: num.name.toUpperCase(),
        level: num.level * 2,
        health: num.health * 3
    }));
    const possibleWinners = charactersPowerUp.filter((num) => num.health > 1000);
    console.log(charactersPowerUp); //Lấy danh sách chỉ số sau khi Power Up
    console.log(possibleWinners); // Lấy danh sách người có chỉ số health > 1000
}
createCharacters()

/*------------------------------------------------------------------------------*/
/*Bài 2: Tạo hàm printLeaderboard:
● Nhận vào tham số: players là mảng các object: [{name: "Mario", score:
1000}, ...]
● Sắp xếp mảng người chơi theo thứ tự score từ cao đến thấp.
● In ra bảng xếp hạng. Lưu ý: với 3 vị trí 1, 2, 3, hãy thêm huy chương phía
trước (🥇, 🥈, 🥉)*/
function printLeaderboard() {
    const players = [
        {
            name: "Mario",
            score: 1000,
        },
        {
            name: "Luci",
            score: 800,
        },
        {
            name: "Perna",
            score: 1200,
        },
        {
            name: "Elenoa",
            score: 1100,
        },
    ];
    const playersSorted = players.sort((a, b) => b.score - a.score);
    const leaderboard = players.map((player, index) => {
        let medal = "";
        if (index === 0) medal = "🥇 ";
        else if (index === 1) medal = "🥈 ";
        else if (index === 2) medal = "🥉 ";
        else medal = `${index + 1}. `;
        return `${medal} ${player.name} - ${player.score} pts`;
        //console.log(`${medal} ${player.name} - ${player.score} pts`); 
        //Khi dùng console lại báo lỗi [ undefined, undefined, undefined, undefined ]
    });
    console.log(playersSorted); // Danh sách người chơi sau khi sắp xếp
    console.log(leaderboard); // Bảng xếp hạng với huy chương
};
printLeaderboard()

