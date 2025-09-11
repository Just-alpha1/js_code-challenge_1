


const readline = require("readline");


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


rl.question("Enter the speed of the car: ", function(input) {
    
    const speed = Number(input);

    
    function speedDetector(speed) {
        const speedLimit = 70; 
        const kmPerPoint = 5;   

       
        if (speed <= speedLimit) {
            return "Ok";
        } else {  
            
            let excessSpeed = speed - speedLimit;
            
            
            let points = Math.floor(excessSpeed / kmPerPoint);

           
            if (points > 12) {
                return "License suspended";
            } else {
                return `Points: ${points}`;
            }
        }
    }

    
    console.log(speedDetector(speed));

    
    rl.close();
});