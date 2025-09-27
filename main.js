
const array = ["non", "asal", "banan", "olma", "Aziza", "moshina", "Gul"];

const bor = array.filter(array => array.toLowerCase().includes("n"))
const yoq = array.filter(array => !array.toLowerCase().includes("n"))

console.log(bor,`n harfi bor sozlar`);
console.log(yoq,`n harfi yoq sozlar`);


// const bor = array.filter(array => array.toLowerCase().includes("n"))
// const yoq = array.filter(array => array.toLowerCase().includes("n"))

// const items = ['non', 'banan', 'moshina']
// console.log(items , "n harfi ishtirok etgan sozlar");
// const itemss = ['asal', 'olma', 'Aziza', 'Gul']
// console.log(itemss , "n harfi ishtirok etmagann sozlar");