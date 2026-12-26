let country = "Bharat";

console.log(country.toUpperCase())
console.log(country.toLowerCase())

// Slicing

console.log(country.slice(1,4))
console.log(country.slice(1))

console.log(country.replace("Bh", "47"))

let s = "My";
console.log(s.concat(country))
console.log(s.concat(country, " is great"))

let s1 = " Hello ";
console.log(s1.trim())

// string is immutable

console.log(s.charAt(0))

console.log(country.indexOf("ha"))

console.log(country.startsWith("Bh"))
console.log(country.startsWith("at"))
console.log(country.endsWith("at"))