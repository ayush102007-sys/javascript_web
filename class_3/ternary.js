let a = 32
let b = 8

let c = a > b ? (a-b) : (b-a)

/*
this translates to:
if (a>b){
    let c = a - b;
}
else{
    let c = b - a;
}
*/

console.log(c)