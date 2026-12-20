let marks = {
    maths: 20,
    physics: 10,
    chemistry: 20,
    english: 9,
    electrical: 13
}
let total = 0;

for (const subject in marks){
    const score = marks[subject];
    total += score;
}

let percent_score = (total / 100) * 100;

if (percent_score >= 90) {
    console.log(`Final Score : ${total}  |  Percentage : ${percent_score} %`)
    console.log("Grade A");
}
else if (percent_score >= 80) {
    console.log(`Final Score : ${total}  |  Percentage : ${percent_score} %`)
    console.log("Grade B");
}
else if (percent_score >= 70) {
    console.log(`Final Score : ${total}  |  Percentage : ${percent_score} %`)
    console.log("Grade C");
}
else if (percent_score >= 40) {
    console.log(`Final Score : ${total}  |  Percentage : ${percent_score} %`)
    console.log("Grade D");
}
else {
    console.log(`Final Score : ${total}  |  Percentage : ${percent_score} %`)
    console.log("Fail");
}