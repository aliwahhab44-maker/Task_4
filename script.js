let name = "Ali";
let age = 25;

let user = {
    name: "Ali",
    age: 25,
    email: "aliwahhab44@gmail.com",
    country: "Syria",
    skills: ["HTML", "CSS"]
};

console.log(user);
console.log(user.name);

const users = [
    { name: "Ali", age: 25, email: "ali@mail.com", country: "Yemen", skills: ["HTML", "CSS"] },
    { name: "Sara", age: 22, email: "sara@mail.com", country: "Egypt", skills: ["JS", "React"] },
    { name: "Omar", age: 30, email: "omar@mail.com", country: "Yemen", skills: ["Python"] },
    { name: "Lina", age: 27, email: "lina@mail.com", country: "Jordan", skills: ["CSS", "JS"] },
    { name: "Hasan", age: 19, email: "khaled@mail.com", country: "Egypt", skills: ["HTML"] }
];

console.log(users);

console.log(users[0]);          // المستخدم الأول (Ali)
console.log(users[0].name);     // "Ali"
console.log(users[1].country);  // "Egypt"
console.log(users[2].skills[0]);// "Python"
console.log(users.length);      // 5 (عدد المستخدمين)

console.log(users[3].name);
console.log(users[4].country);
console.log(users[1].skills[1])

const found = users.find(u => u.name === "Hasan");
console.log(found);

const yemenUsers = users.filter(u => u.country === "Yemen");
console.log(yemenUsers);

const sorted = [...users].sort((a, b) => a.age - b.age);
console.log(sorted);

const names = users.map(u => u.name);
console.log(names);

users.forEach(u => console.log(u.name));

const total = users.reduce((sum, u) => sum + u.age, 0);
const average = total / users.length;
console.log(average);