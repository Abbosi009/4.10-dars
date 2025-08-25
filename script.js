// 1. Sonning toq bo‘luvchilari yig‘indisi
function getOddDividersSum(n) {
    let sum = 0;
    let arr = [];
    for (let i = 1; i <= n; i++) {
        if (n % i === 0 && i % 2 === 1) {
            arr.push(i);
            sum += i;
        }
    }
    console.log(arr.join(", "));
    return sum;
}
console.log("1 =>", getOddDividersSum(30)); // 24


// 2. Massivdan so‘zni qidirish
function search(arr, str) {
    let res = arr.filter(el => el.toLowerCase().includes(str.toLowerCase()));
    return res;
}
let arr1 = ["Abdulaziz", "Shahobiddin", "Shohrux", "Shukurjon", "Azamat", "Rahmatulla"];
console.log("2 =>", search(arr1, "az")); // ["Abdulaziz", "Azamat"]


// 3. n ga bo‘linadigan elementlar yig‘indisi
function getDividersSum(arr, n) {
    let res = arr.filter(el => el % n === 0);
    console.log(res.join(", "));
    return res.reduce((a, b) => a + b, 0);
}
console.log("3 =>", getDividersSum([2, 5, 7, 10, 0, 18, 15], 5)); // 30


// 4. Darak gap tekshirish
function checkSentence(str) {
    return str[0] === str[0].toUpperCase() && str.endsWith(".");
}
console.log("4 =>", checkSentence("Abdulaziz programmer is full-stack developer.")); // true


// 5. Upper va lower case sanash
function getNumberOfCases(str) {
    let upper = 0, lower = 0;
    for (let ch of str) {
        if (/[A-Z]/.test(ch)) upper++;
        if (/[a-z]/.test(ch)) lower++;
    }
    return { upperCases: upper, lowerCases: lower };
}
console.log("5 =>", getNumberOfCases("Abdulaziz Programmer"));


// 6. Objectni stringga aylantirish
function changeObjToString(obj) {
    let keys = Object.keys(obj).join("");
    let values = Object.values(obj).join("");
    return keys + values;
}
console.log("6 =>", changeObjToString({ a: 1, b: 2, c: 3 })); // abc123


// 7. Products summasi id orqali
const products = [
    { id: 1, name: 'Bike', price: 100 },
    { id: 2, name: 'TV', price: 400 },
    { id: 3, name: 'Album', price: 800 },
    { id: 4, name: 'Book', price: 600 },
    { id: 5, name: 'Phone', price: 500 },
    { id: 6, name: 'Computer', price: 1000 },
    { id: 7, name: 'Skate', price: 300 },
    { id: 8, name: 'Keyboard', price: 200 },
    { id: 9, name: 'Bottle', price: 700 },
];
function getProductsSum(...ids) {
    let sum = 0;
    ids.forEach(id => {
        let prod = products.find(p => p.id === id);
        if (prod) {
            console.log(prod.price);
            sum += prod.price;
        }
    });
    return sum;
}
console.log("7 =>", getProductsSum(4, 6, 9)); // 2300


// 8. Eng qimmat n ta mahsulot
function getTopProducts(products, n) {
    let sorted = [...products].sort((a, b) => b.price - a.price);
    return sorted.slice(0, n).map(p => p.name);
}
console.log("8 =>", getTopProducts(products, 3)); // ["Computer", "Album", "Bottle"]


// 9. Stringga count() qo‘shish
String.prototype.count = function (char) {
    let c = 0;
    for (let ch of this) if (ch.toLowerCase() === char.toLowerCase()) c++;
    return c;
};
let str = "Abdulaziz Programmer";
console.log("9 =>", str.count("a")); // 2


// 10. Product constructor
function Product(name, company, price, discount = 0) {
    this.name = name;
    this.company = company;
    this.price = price;
    this.discount = discount;
}
Product.prototype.getInfo = function () {
    if (this.discount > 0) {
        let newPrice = this.price - (this.price * this.discount / 100);
        return `${this.company} kompaniyasi tomonidan ishlab chiqarilgan ${this.name} ning asl narxi ${this.price}$. Aksiyadagi narxi esa ${newPrice}$.`;
    } else {
        return `${this.company} kompaniyasi tomonidan ishlab chiqarilgan ${this.name} ning asl narxi ${this.price}$. Aksiya mavjud emas!`;
    }
};

let p1 = new Product("Iphone 15", "Apple", 1500, 20);
let p2 = new Product("S22", "Samsung", 1200);
console.log("10 =>", p1.getInfo());
console.log("10 =>", p2.getInfo());
// 1. Ifodani hisoblash
function getSum(n) {
    let oddProduct = 1;
    let evenProduct = 1;
    for (let i = 1; i <= n; i++) {
        oddProduct *= (2 * i - 1);
        evenProduct *= (2 * i);
    }
    console.log(`${oddProduct} + ${evenProduct} = ${oddProduct + evenProduct}`);
    return oddProduct + evenProduct;
}
console.log("1 =>", getSum(3)); // 63


// 2. Eng ko‘p xonali son
function getHighestNumberOfDigits(arr) {
    return arr.reduce((a, b) => (String(b).length > String(a).length ? b : a));
}
console.log("2 =>", getHighestNumberOfDigits([1589, 31851, 512, 180975, 78])); // 180975


// 3. Massivdan faqat string elementlar
function getStringArr(arr) {
    return arr.filter(el => typeof el === "string");
}
console.log("3 =>", getStringArr([1, "Abdulaziz", "Elbek", false, [], "Jurabek", {}]));


// 4. Tinish belgilari soni
function getPunctuationNumber(str) {
    const punctuationSigns = ['!', '"', '#', '$', '%', '&', "'", '(', ')', '*', '+', ',', '-', '.', '/', ':', ';', '<', '=', '>', '?', '@', '[', '\\', ']', '^', '_', '`', '{', '|', '}', '~', "'"];
    let count = 0;
    for (let ch of str) if (punctuationSigns.includes(ch)) count++;
    return count;
}
console.log("4 =>", getPunctuationNumber("Hello! How are you? I'm doing great. What's new?")); // 6


// 5. Harflarni almashtirish
function switchLetters(str) {
    let res = "";
    for (let ch of str) {
        if (ch === ch.toUpperCase()) res += ch.toLowerCase();
        else res += ch.toUpperCase();
    }
    return res;
}
console.log("5 =>", switchLetters("Abdulaziz Programmer")); // aBDULAZIZ pROGRAMMER


// 6. Objectni massivga aylantirish
function changeObjToArr(obj) {
    return Object.entries(obj).map(([k, v]) => k + v);
}
console.log("6 =>", changeObjToArr({ a: 1, b: 2, c: 3 })); // ["a1", "b2", "c3"]


// 7. Studentlarni ajratish
function seperateStudents(students) {
    let grant = students.filter(s => s.isGrant).map(s => s.name);
    let contract = students.filter(s => !s.isGrant).map(s => s.name);
    return { grant, contract };
}
let students = [
    { name: "Jurabek", isGrant: false },
    { name: "Elbek", isGrant: true },
    { name: "Shamshod", isGrant: false },
    { name: "Kamola", isGrant: false },
    { name: "Gulnoza", isGrant: true },
    { name: "Savlatbek", isGrant: false },
];
console.log("7 =>", seperateStudents(students));


// 8. Kitoblarning jami sahifalari
function getTotalPages(books) {
    return books.filter(b => b.isReadFinished).reduce((sum, b) => sum + b.pages, 0);
}
const books = [
    { name: "The Great Gatsby", pages: 180, isReadFinished: true },
    { name: "To Kill a Mockingbird", pages: 336, isReadFinished: false },
    { name: "Atom habits", pages: 328, isReadFinished: true },
    { name: "Pride and Prejudice", pages: 432, isReadFinished: false },
    { name: "The Catcher in the Rye", pages: 224, isReadFinished: true },
    { name: "The Hobbit", pages: 310, isReadFinished: false },
    { name: "The Lord of the Rings", pages: 1178, isReadFinished: true },
    { name: "Harry Potter", pages: 320, isReadFinished: true },
    { name: "Fahrenheit 451", pages: 249, isReadFinished: false },
    { name: "To the Lighthouse", pages: 209, isReadFinished: true }
];
console.log("8 =>", getTotalPages(books)); // 2439


// 9. Objectga keys() qo‘shish
Object.prototype.keys = function () {
    return Object.keys(this);
};
let obj = { a: 1, b: 2, c: 3 };
console.log("9 =>", obj.keys()); // ["a", "b", "c"]


// 10. Student constructor
function Student(firstName, lastName, university, course, totalYears, isGrant) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.university = university;
    this.course = course;
    this.totalYears = totalYears;
    this.isGrant = isGrant;
}
Student.prototype.getInfo = function () {
    let grantStatus = this.isGrant ? "grant asosida" : "kontrakt asosida";
    let leftYears = this.totalYears - this.course;
    return `${this.firstName} ${this.lastName} ${this.university} universitetida ${this.course}-kursda ${grantStatus} o'qiydi. ${leftYears} yildan keyin universitetidan qutuladi.`;
};
let student = new Student("Abdulaziz", "Programmer", "TATU", 3, 4, true);
console.log("10 =>", student.getInfo());