// let user = {
//     age: 16,
//     firstName: "Shaxriyor",
//     lastName:"Usmonov",
//     job: "Student",
//     isMarried: "No",
//     adress: "Kokand",
// }


// let myCar = {
//     carModel: "Onix",
//     color: "white",
//     company: "GM",
//     hoursePower: 90,
//     model: "Sedan",
//     price: 165000000,
//     speed: "200km/h",
// }

// let product = {
//     model: "Infinix Hot 30",
//     price: 1500000000,
//     batary: "5000mah",
//     Osversion: "android",

// }

// console.log(user);

// console.log(myCar);

// vazifa 
//=================================================================


// 40
// function uzunlik(str) {
//     if (str === "") {
//         return 0;
//     }

//     return 1 +  uzunlik(str.slice(1))
// }

// console.log(uzunlik("  "));


// 41


// function bolinsin(x, y) {
//     return x % y === 0;

// }

// console.log(bolinsin(98, 7));

// console.log(bolinsin(85, 4));

// 42

// Funksiyaga raqam string ko’rinishida berilsa, funksiya ushbu
// ma’lumotni yana raqam ma’lumot turi ko’rinishida qaytarib
// bersin.

// function raqam(str) {
//     return Number(str);
// }


// console.log(raqam("100"));


// 43

// To’rtburchakning yuzini hisoblaydigan funksiya yasang.
// Bunda funksiyaga to’rtburchakning(ya’ni to’g’ri turtburchak)
// tomonlari beriladi. Funksiya uning yuzini qaytarishi kerak,
// agar tomonlar xato kiritilgan bo’lsa funksiya -1 qaytarsin.


// function tortYuzi(a, b) {
//     if (!(a > 0 && b > 0)) return -1;    
//     return  a*b


// }

// console.log(tortYuzi(0, 2));

// 44

// function ismFam(ism, familiya) {
//     return familiya + ", " +  ism;
// }

// console.log(ismFam("shaxriyor", "usmonov"));

// 45

// function bug(boolean) {
//     if (boolean === true) {
//         return "sad days";
        
//     } else {
//         return "it's a good day";
        
//     }
// }


// console.log(bug(true));

// 46

// .Shunday funksiya yasangki, ushbu funksiya 2ta argument
// qabul qiladi. Birinchi argument massive, ikkinchi argument
// ushbu massivni boshidan boshlab nechta elementni tushurib
// 22
// EDABIT
// qoldirish. Tushirib qoldirilgandan so’ng funksiya natijani
// qaytarsin.
// function tushirMassiv(arr, tushirishSoni) {
// // code...
// }
// Namuna:
// tushirMassiv([1, 2, 3], 1) ᔍ [2, 3]
// tushirMassiv([1, 2, 3], 2) ᔍ [3]
// tushirMassiv([1, 2, 3], 5) ᔍ []
// tushirMassiv([1, 2, 3], 0) ᔍ [1, 2, 3]

// function tushirMassiv(arr, tushirishSoni) {
//   return arr.slice(tushirishSoni);
// }

// console.log(tushirMassiv([1, 2, 3], 1)); 
// console.log(tushirMassiv([1, 2, 3], 2)); 
// console.log(tushirMassiv([1, 2, 3], 5)); 
// console.log(tushirMassiv([1, 2, 3], 0)); 


// // 47
// function ovozlar(ovozObj) {
//   return ovozObj.upvotes - ovozObj.downvotes;
// }

// // 48
// function negativ(son) {
//   return son > 0 ? -son : son;
// }

// // 49
// function almash(arr) {
//   const natija = [];
//   for (let i = arr.length - 1; i >= 0; i--) {
//     natija.push(arr[i]);
//   }
//   return natija;
// }

// // 50
// function kinogaKirish(yosh, otaOna) {
//   return yosh >= 15 || otaOna;
// }

// // 51
// function oshir1ga(arr) {
//   return arr.map(x => x + 1);
// }

// // 52
// var ism = "Donyor";
// var familiya = "Olimov";
// var natija = `${ism} ${familiya}`;

// // 53
// var holatiYaxshimi = true;
// var holati = holatiYaxshimi ? "yaxshi" : "yaxshi emas";

// // 54
// function sozUzunligi(str) {
//   return str.length % 2 === 0;
// }

// // 55
// function daraja(x, y) {
//   return x ** y;
// }

// // 56
// function songiElement(arr) {
//   return arr[arr.length - 1];
// }

// // 57
// function kabisa(yil) {
//   return (yil % 4 === 0 && yil % 100 !== 0) || yil % 400 === 0;
// }

// // 58
// function soz(word) {
//   return word.slice(1);
// }

// // 59
// function teskariBool(bool) {
//   return !bool;
// }

// // 60
// function juftMiToqmi(son) {
//   return son % 2 === 0 ? "juft" : "toq";
// }

// // 61
// function qutilar(qavat) {
//   return qavat * qavat;
// }

// // 62
// function arrayToString(arr) {
//   return arr.join("");
// }

// // 63
// function birlash(arr1, arr2) {
//   return [...arr1, ...arr2];
// }

// // 64
// function topIndex(arr, str) {
//   return arr.indexOf(str);
// }

// // 65
// function arrElement(arr, index) {
//   return arr[Math.floor(index)];
// }

// // 66
// function namuna(arr) {
//   return arr.reduce((a, b) => a + b, 0);
// }

// // 67
// function sozSon(soz) {
//   const sonlar = {
//     nol: 0,
//     bir: 1,
//     ikki: 2,
//     uch: 3,
//     "to'rt": 4,
//     besh: 5,
//     olti: 6,
//     yetti: 7,
//     sakkiz: 8,
//     "to'qqiz": 9,
//   };
//   return sonlar[soz];
// }

// // 68
// function bormi(arr, son) {
//   return arr.includes(son);
// }

// // 69
// function sonString(arr) {
//   return arr.map(x => String(x));
// }

// // 70
// function kubikchalar(n) {
//   return 6 * n * n;
// }


