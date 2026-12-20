console.log("Loops Tutorial JS")

let a = 1;

// For loops :-

for (let i = 0; i < 100; i++){
    console.log(a + i)
}

obj = {
    name: "Binay",
    job: "teacher",
    age: 32
}

for (const key in obj) {
    const element = obj[key];
    
    console.log(key, element)
}

for (const ele of "India") {
    console.log(ele)
}


