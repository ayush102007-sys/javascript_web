function student(name) {
    console.log(`Name of the student ${name}`)
    console.log(`${name} is a very good student`)
    console.log(`${name} scored well in WBJEE exam 2026`)
}

student("Saikat")

function sum(a, b, c=3){
    // console.log(a + b)
    console.log(a, b, c)
    return a + b + c
}
sum(7, 4);  // function invocation
let result1 = sum(3, 6);  
let result2 = sum(3);  // b is undefined


console.log("The sum of the numbers is ", result1)
console.log("The sum of the numbers is ", result2) // NaN

// Arrow Function
const func1 = (x) => {
    console.log("I am an arrow function", x)
}

func1(23);
func1(33);
func1("+");