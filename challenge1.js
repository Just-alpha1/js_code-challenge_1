

const readline = require("readline");


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


rl.question("Enter student marks (0 - 100): ", function(input) {
    const marks = Number(input); 
 
    function calculateGrade(marks) {
        
        if (isNaN(marks) || marks < 0 || marks > 100) {
            return "Invalid marks! Please enter a number between 0 and 100.";
        }

        
        if (marks > 79) {
            return "Grade: A";
        } else if (marks >= 60) {
            return "Grade: B";
        } else if (marks >= 49) {
            return "Grade: C";
        } else if (marks >= 40) {
            return "Grade: D";
        } else {
            return "Grade: E";
        }
    }
    console.log(calculateGrade(marks));


    rl.close();
});