// Grade for a score from 0 to 100
const score = 100;
let grade;

if (score>=91) {
    grade = "A";
} else if (score>=81) {
    grade="B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade="F";
}

const status = score>= 51 ? "passed" : "not passed";


//function Message(grade)
switch (grade) {
    case "A":
        console.log("Excellent!");
      break;
    case "B":
      console.log("Good job!");
      break;
    case "C":
      console.log("Fine.");
      break;
    case "D":
      console.log("Satisfactory.");
      break;
    case "E":
      console.log("Barely passed.");
      break;
    case "F":
      console.log("You need to work harder!");
      break;
    default:
      console.log("Unknown grade.");
      break;
  }

console.log("Score " + score + " -> grade " + grade + " (" + status + ")");
