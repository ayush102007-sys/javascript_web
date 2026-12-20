/* Faulty calculator -> 10% of the times performs wrong.

+ ---> -
- ---> *
* ---> /
/ ---> **

*/

const methods = (choice) => {
        return choice
    }

function faulty_calc(a, b){
    const faulty = Math.random()
    if(operator == "+"){
        return faulty < 0.1 ? (a - b):(a + b);
    }
    else if(operator == "-"){
        return faulty < 0.1 ? (a * b):(a - b);
    }
    else if(operator == "*"){
        return faulty < 0.1 ? (a / b):(a * b);
    }
    else if(operator == "/"){
        return faulty < 0.1 ? (a ** b):(a / b);
    }
}

const operator = methods("+");
result = faulty_calc(8, 2)
console.log("Output :", result)