                     
                     
                        /*-----Chapter 6 to 9 Assignment-----*/    



    //   // Q1 

    //     var a = +prompt("Enter a number:1 to  100"); 
    //     document.write("<br>");
    //     document.write(`The value of a is: ${a}<br><br>`);
    //     document.write("..........................................." + "<br><br>");

    //     document.write(`The value of ++a is: ${++a} <br>`);
    //     document.write(`Now the value of a is: ${a} <br><br>`);

    //     document.write(`The value of a++ is: ${a++} <br>`);
    //     document.write(`Now the value of a is: ${a} <br><br>`);

    //     document.write(`The value of --a is: ${--a} <br>`);
    //     document.write(`Now the value of a is: ${a} <br><br>`);
    //     document.write(`The value of a-- is: ${a--} <br>`);
    //     document.write(`Now the value of a is: ${a} <br><br>`);

       // Q2

        // var a = 2, b = 1;
        // var result = --a - --b + ++b + b--;
        // document.write(`The result is: ${result}<br><br>`);

        // Q3
        
    //     var userName = prompt("Enter your name:");
    //     alert(`Welcome ${userName}!`);

      // Q4
        // var num = +prompt("Enter a number to show its multiplication table:", "0");
       

        //  document.write("<b>Table of " + num + "</b><br><br>");

        //  for (let i = 1; i <= 10; i++) {
        //      document.write(`${num} × ${i} = ${num * i}<br>`);
            
        //     }

      // Q5
        
    //     var subject1 = prompt("Enter name of subject 1:");
    //     var subject2 = prompt("Enter name of subject 2:");
    //     var subject3 = prompt("Enter name of subject 3:");

    //     var totalMarks = 100;

    //     var marks1 = +prompt(`Enter marks obtained in ${subject1}:`);
    //     var marks2 = +prompt(`Enter marks obtained in ${subject2}:`);
    //     var marks3 = +prompt(`Enter marks obtained in ${subject3}:`);

    //     var totalObtained = marks1 + marks2 + marks3;
    //     var percentage = (totalObtained / (totalMarks * 3)) * 100;

    //     document.write("<table border='1'>");
    //     document.write("<tr><th>Subject</th><th>Total Marks</th><th>Marks Obtained</th><th>Percentage</th></tr>");
    //     document.write(`<tr><td>${subject1}</td><td>${totalMarks}</td><td>${marks1}</td><td>${(marks1 / totalMarks) * 100}%</td></tr>`);
    //     document.write(`<tr><td>${subject2}</td><td>${totalMarks}</td><td>${marks2}</td><td>${(marks2 / totalMarks) * 100}%</td></tr>`);
    //     document.write(`<tr><td>${subject3}</td><td>${totalMarks}</td><td>${marks3}</td><td>${(marks3 / totalMarks) * 100}%</td></tr>`);
    //     document.write(`<tr><th>Total</th><th>${totalMarks * 3}</th><th>${totalObtained}</th><th>${percentage}%</th></tr>`);
    //     document.write("</table>");  

    
                           /*-------Chapter 9 to 11  assignment ---------*/ 


      // Q1

    //   var city = prompt("Enter city name:");
    //   if (city.toLowerCase() === "karachi") {
    //       alert("Welcome to the city of lights!");
    //   }

      // Q2
      
    //  var gender = prompt("Enter your gender (male/female):");
    //  if (gender.toLowerCase() === "male") {
    //      alert("Good Morning Sir.");
    //  } else if (gender.toLowerCase() === "female") {
    //      alert("Good Morning Ma'am.");
    //  }

      // Q3   
    // var signalColor = prompt("Enter traffic signal color (red/yellow/green):");
    // if (signalColor.toLowerCase() === "red") {
    //     alert("Must Stop");
    // } else if (signalColor.toLowerCase() === "yellow") {
    //     alert("Ready to move");
    // } else if (signalColor.toLowerCase() === "green") {
    //     alert("Move now");
    // }

      // Q4

    // var fuel = +prompt("Enter remaining fuel in car (in litres):");
    // if (fuel < 0.25) {
    //     alert("Please refill the fuel in your car");
    // }

      // Q5 
    

    // var b = 82;
    // if (b++ === 83) {
    //     alert("given condition for variable b is true");
    // }

    // Q6
    // var marks1 = +prompt("Enter marks obtained in subject 1:");
    // var marks2 = +prompt("Enter marks obtained in subject 2:");
    // var marks3 = +prompt("Enter marks obtained in subject 3:");

    // var totalMarks = 300;
    // var totalObtained = marks1 + marks2 + marks3;
    // var percentage = (totalObtained / totalMarks) * 100;

    // alert(`Total Marks: ${totalMarks}`);
    // alert(`Marks Obtained: ${totalObtained}`);
    // alert(`Percentage: ${percentage.toFixed(2)} %`);

    // if (percentage >= 80) {
    //     alert("Grade: A-one \n Remarks: Excellent");
    // } else if (percentage >= 70) {
    //     alert("Grade: A \n Remarks: Good");
    // } else if (percentage >= 60) {
    //     alert("Grade: B \n Remarks: You need to improve");
    // } else {
    //     alert("Grade: Fail \n Remarks: Sorry");
    // } 

    // Q7
    
    // var secretNumber = 9;
    // var userGuess = +prompt("Guess the secret number (between 1 and 10):");
    // if (userGuess === secretNumber) {
    //     alert("Bingo! Correct answer.");
    // } else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
    //     alert("Close enough to the correct answer.");
    // } else {
    //     alert("Wrong guess. Try again!");
    // }

    // Q8 
    // var number = +prompt("Enter a number to check if it's divisible by 3:");
    // if (number % 3 === 0) {
    //     alert(`${number} is divisible by 3.`);
    // } else {
    //     alert(`${number} is not divisible by 3.`);
    // }

    // Q9
    // var number = +prompt("Enter a number to check if it's even or odd:");
    // if (number % 2 === 0) {
    //     alert(`${number} is an even number.`);
    // } else {
    //     alert(`${number} is an odd number.`);
    // }

    // Q10
    // var temperature = +prompt("Enter the temperature:");
    // if (temperature > 40) {
    //     alert("It is too hot outside.");
    // } else if (temperature > 30) {
    //     alert("The weather today is normal.");
    // } else if (temperature > 20) {
    //     alert("Today's weather is cool.");
    // } else if (temperature > 10) {
    //     alert("OMG! Today's weather is so cool.");
    // }

    // Q11
    // var num1 = +prompt("Enter first number:");
    // var num2 = +prompt("Enter second number:");
    // var operation = prompt("Enter operation (+, -, *, /, %):");

    // var result;
    // if (operation === "+") {
    //     result = num1 + num2;
    // } else if (operation === "-") {
    //     result = num1 - num2;
    // } else if (operation === "*") {
    //     result = num1 * num2;
    // } else if (operation === "/") {
    //     result = num1 / num2;    
    // } else if (operation === "%") {
    //     result = num1 % num2;
    // }  else {
    //     alert("Invalid operation");
    // }

    // if (result !== undefined) {
    //     alert(`The result of ${num1} ${operation} ${num2} is : ${result}`);
    // }  