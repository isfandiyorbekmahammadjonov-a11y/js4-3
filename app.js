//40.Shunday funksiya yasangki, ushbu funksiya stringni ichida
//nechta belgi borligini aytsin. Bunda length propertisidan foydalanmang va rekursiv
//funksiya ishlating.
let str = "hello".split("");
let count = 0;
str.forEach((item) => {
  count++;
});
console.log(count);
//41.Funksiya 2ta argument qabul qiladi. Birinchi argument
//ikkinchi argumentdan katta emas. Agar birinchi argumentni
//ikkinchisiga bo’linsa, funksiya true qaytaradi aks holda false
function tekshirmoq(a, b) {
  if (a < b && b % a === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(tekshirmoq(6, 12));
//42.Funksiyaga raqam string ko’rinishida berilsa, funksiya ushbu
//ma’lumotni yana raqam ma’lumot turi ko’rinishida qaytarib
//bersin.
function num(num) {
  return Number(num);
}
console.log(num("40421"));
//43.To’rtburchakning yuzini hisoblaydigan funksiya yasang.
//Bunda funksiyaga to’rtburchakning(ya’ni to’g’ri turtburchak)
//tomonlari beriladi. Funksiya uning yuzini qaytarishi kerak,
//agar tomonlar xato kiritilgan bo’lsa funksiya -1 qaytarsin
function tortYuzi(a, b) {
  if (a <= 0 || b <= 0) {
    return -1;
  }
  return a * b;
}
console.log(tortYuzi(3, 4));
//44.Funksiyaga ism va familiya argument qilib berilsa, funksiya
//“ism, familiya” formatdagi string qaytarsin
function ismFam(ism, fam) {
  return fam + "," + ism;
}
console.log(ismFam("Isfandiyor", "Mahammadjonov"));
//45.Quyidaga namunani kuzatgan holda funksiya yasang.
function day(kun) {
  if (kun == true) {
    return "sad days";
  } else {
    return "it's a good day";
  }
}
console.log(day(true));
//46.Shunday funksiya yasangki, ushbu funksiya 2ta argument
//qabul qiladi. Birinchi argument massive, ikkinchi argument
//ushbu massivni boshidan boshlab nechta elementni tushurib
//qoldirish. Tushirib qoldirilgandan so’ng funksiya natijani
//qaytarsin.
function arr(a, b) {
  console.log(a);
  return a.slice(b);
}
console.log(arr(["olma", "banan", "kivi", "sut", "suv", "qatiq"], 2));
//47.Funksiya argument sifatida ovoz berib qo’llab quvvatlashlar
//soni va ovoz berib qo’llamaganlar sonini qabul qiladi. Funksiya
//natijani qaytarsin.
function ovozlar(qolagan, qolamagan) {
  return qolagan - qolamagan;
}
console.log(ovozlar(15, 12));
//48.Funksiya son qabul qilsa, ushbu sonning negativini qaytarsin.
function negativ(son) {
  return -son;
}
console.log(negativ(12));
//49.Massivni elementlarini o’rnin almashtiradigan funksiya
//yasang. Reverse metodi siz ham urinib ko’ring.
function almash(arr) {
  return arr.reverse();
}
console.log(almash([1, 2, 3, 4, 5]));
//50.Kinoteatrga bollar kino ko’rgani kirmoqchi bunda 2ta talab
//mavjud. Shunda funksiya 2ta argument qabul qiladi. Bolaning
//yoshini va ota-onasi bilan birgami degan boolean qiymat. Agar
//bolaning yoshi kamida 15 bo’lsa va ota-onasi bilan birga bo’lsa
//funksiya true qaytarsin aks holda false.
function kinogaKirish(yosh, otaOna) {
  return yosh >= 15 && otaOna === true;
}
console.log(kinogaKirish(15, true));
//51.Quyidagi namunalarda kamchilik bor funksiya aslida har
//bir massivning elementiga 1 qo’shishi kerak. Funksiya to’g’ri
//yasang.
let sonlar = [1, 2, 3, 4, 5];
let res = sonlar.map((son) => {
  return son + 1;
});
console.log(res);
//52.Template string yordamida ya’ni backticlar orqali “ ushbu
//formatdagi stringni hosil qiling.
let ism = "Isfandiyor";
let familiya = "Mahammadjonov";
console.log(ism + " " + familiya);
//53.Quyidagi namunani ternary operator ko’rinishida yozing.
//Ternary operatorga misol:
let holatiYaxshimi = false;
console.log(holatiYaxshimi ? "yaxshi" : "yaxshi emas");
//54.Funksiya string qabul qiladi. Agar ushbu stringning uzunligi.
//juft bo’lsa funksiya true qaytarsin, aks holda false
function sozUzunligi(str) {
  if (str.length % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(sozUzunligi("salom"));
//55.Funksiya 2ta argument qabul qiladi. Ikkala argument ham
//son, funksiya 1-sonni 2-songa darajaga ko’tarilgan qiymatni
//qaytarsin.
function daraja(x, y) {
  return x ** y;
}
console.log(daraja(5, 2));
//56.Funksiya massiv qabul qiladi. Ushbu funksiya massivning
//so’nggi elementini qaytarib bersin
function songiElement(arr) {
  return arr[arr.length - 1];
}
console.log(songiElement(["olma", "sut", "yaxshi", "yomon", "bo'ri", "tulki"]));
//57.Kabisa yilini aniqlaydigan funksiya yasang. Agar kiritilgan
//yil kabisa bo’lsa funksiya true qaytaradi, aks holda false. Kabisa
//yili 4ga bo’linadigan yil bo’lib, lekin 100ga bo’linsa u holda
//400ga ham bo’linganidagina kabisa hisoblanadi.
function kabisa(yil) {
  if ((yil % 4 === 0 && yil % 100 !== 0) || yil % 400 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(kabisa(2020));
//58.Funskiyaga so’z kiritilsa funksiya ushbu so’zni birinchi
//harfisiz qaytarib bersin.
function soz(word) {
  return word.slice(1);
}
console.log(soz("salom"));
//59.Boolen qiymatini teskarisini qaytarib beradigan funksiya
//yasang
function teskariBool(bool) {
  return !bool;
}
console.log(teskariBool(true));
//60.Funskiya son qabul qiladi, agar son juft bo’lsa funskiya “juft”
//qaytaradi, agar toq bo’lsa “toq” qaytarsin.
function juftMiToqmi(son) {
  if (son % 2 === 0) {
    return "juft";
  } else {
    return "toq";
  }
}
console.log(juftMiToqmi(12));
//61.Quyidagi rasmga muvofiq qutilar teriladi. Qutilarning
//qavatiga qarab ularning soni oshib boradi.
let n = [1, 2, 3, 4, 5];
let nat = sonlar.map((n) => {
  return n * n;
});
console.log(nat);
//62.Funskiya massiv qabul qiladi, ushbu massivni ichida yoki
//stringlar yoki numberlar joyshlashgan bo’ladi. funksiya massiv
//elementlarini bitta string qilib qaytarsin
function arrayToString(arr) {
  return arr.join("");
}
console.log(arrayToString(["hello", 12, "salom", 524, "yaxshi", 12]));
//63.Funksia 2ta sonlardan iborat massiv qabul qilsa, ularni
//birlashtirib bitta massiv ko’rinishida qaytarib bersin.
function birlash(arr1, arr2) {
  return arr1.concat(arr2);
}
console.log(birlash([1, 2, 3, 4, 5], [6, 7, 8, 9, 10]));
//64.Funskiya 2ta argument qabul qiladi. 1-argument massiv,
//2-argument ushbu massivning biron elementi. Funksiya ushbu
//elementning massiv ichida nechinchi indexda turishini qaytarib
//bersin.
function topIndex(arr, str) {
  return arr.indexOf(str);
}
console.log(topIndex(["salom", "hello", "Messi"], "Messi"));
//66.Quyidagi namunani kuzatgan holda funksiya yasang.
function namuna(arr) {
  let jami = 0;
  arr.forEach((item) => {
    jami += item;
  });
  return jami;
}
console.log(namuna([1, 2, 3, 4, 5]));
//67.Funksiyaga son so’z ko’rinishida kiritilsa, raqam ko’rinishida
//qaytarilsin
let int = "IkkI".toLowerCase();
switch (int) {
  case "bir":
    console.log(1);
    break;
  case "ikki":
    console.log(2);
    break;
  case "uch":
    console.log(3);
    break;
  case "to'rt":
    console.log(4);
    break;
  case "besh":
    console.log(5);
    break;
  case "olti":
    console.log(6);
    break;
  case "yetti":
    console.log(7);
    break;
  case "sakkiz":
    console.log(9);
    break;
  case "to'qqiz":
    console.log(9);
    break;
  case "nol":
    console.log(0);
    break;
}
//68.Funskiyaga sonlar massivi beriladi, va 2-argument sifatida
//bitta son beriladi agar ushbu son massivni ichida bo’lsa funksiya
//true qaytarsin, aks holda false
function bormi(arr, son) {
  return arr.includes(son);
}
console.log(bormi([1, 2, 3, 4, 5], 4));
//69.Funskiya sonlar va stringlar massivi berilsa, massivning
//ichidagi sonlarni stringga o’girib, ushbu massivni funksiya yana
//qaytarib bersin
function sonString(arr) {
  return String(arr);
}
console.log(sonString([1, "ikki", "uch", 4]));
