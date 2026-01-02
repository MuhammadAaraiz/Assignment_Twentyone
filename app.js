// Question 1
// function power() {
//     let base = +prompt("Enter base value:")
//     let exponent = +prompt("Enter exponent value:")
//     let result = 1
//     for (let i = 1; i <= exponent; i++) {
//         result = result * base
//     }
//     alert(`${base} raised to ${exponent} is ${result}`)
// }

// power()



// Question 2
// function leapYear() {
//     let year = +prompt("Enter a year:");
//     if (year % 4 === 0) {
//         alert("Leap Year")
//     }
//     else (alert("Not a leap year"))
// }

// leapYear()


// Question 3
// function calculateS(a, b, c) {
//     return (a + b + c) / 2
// }

// function calculatearea(a, b, c) {
//     let s = calculateS(a, b, c)
//     return Math.sqrt(s * (s - a) * (s - b) * (s - c))
// }

// let a = +prompt("Enter side a ")
// let b = +prompt("Enter side b ")
// let c = +prompt("Enter side c ")

// let area = calculatearea(a, b, c)
// alert("Area of triangle is " + area)



// Question 4
// function calculate_average(sub1, sub2, sub3) {
//     return (sub1+ sub2+ sub3) / 3
// }

// function calculate_percentage(sub1, sub2, sub3, total_marks) {
//     let obtained_marks = sub1 + sub2 + sub3
//     return (obtained_marks / total_marks) * 100
// }

// function main_function() {
//     let sub1 = +prompt("Enter the marks of Subject 1")
//     let sub2 = +prompt("Enter the marks of Subject 2")
//     let sub3 = +prompt("Enter the marks of Subject 3")
//     let total_marks = +prompt("Enter total marks of all subjects ")

//     let average = calculate_average(sub1, sub2, sub3)
//     let percentage = calculate_percentage(sub1, sub2, sub3, total_marks)
//     alert(`Average: ${average}\nPercentage: ${percentage}`)
// }
// main_function()



// Question 5
// function indexof(str, char) {
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === char) {
//             return i
//         }
//     }
//     return -1
// }

// let user_input = prompt("Enter a string:")
// let character = prompt("Enter a single character to find:")

// let index = indexof(user_input, character)

// if (index !== -1) {
//     alert(`Character ${character} found at index ${index}`)
// }
// else (alert(`Character ${character} not found in the string.`))


// Question 6
// function remove_vowels(sentence) {
//     let result = ""
//     let vowels = "aeiouAEIOU"
//     for (let i = 0; i < sentence.length; i++) {
//         if (!vowels.includes(sentence[i])) {
//             result += sentence[i]
//         }
//     }
//     return result
// }


// let sentence = prompt("Enter a sentence (max 25 characters):")
// if (sentence.length > 25) {
//     sentence = sentence.slice(0, 25)
// }
// let new_sentence = remove_vowels(sentence)
// alert(`Sentence without vowels: ${new_sentence}`);




// Question 7
// function countDoubleVowels(sentence) {
//     let count = 0;

//     for (let i = 0; i < sentence.length - 1; i++) {
//         let first = sentence[i].toLowerCase();
//         let second = sentence[i + 1].toLowerCase();

//         switch (first) {
//             case 'a':
//             case 'e':
//             case 'i':
//             case 'o':
//             case 'u':
//                 switch (second) {
//                     case 'a':
//                     case 'e':
//                     case 'i':
//                     case 'o':
//                     case 'u':
//                         count++;
//                         break;
//                 }
//                 break;
//         }
//     }

//     return count;
// }

// // Example usage with prompt
// let text = prompt("Enter a sentence:");
// let doubleVowels = countDoubleVowels(text);

// alert("Number of occurrences of two vowels in succession: " + doubleVowels);



// function count_double_vowels(sentence) {
//     let count = 0
//     for (let i = 0; i < sentence.length - 1; i++) {
//         let first_vowel = sentence[i].toLowerCase()
//         let second_vowel = sentence[i + 1].toLowerCase()

//         switch (first_vowel) {
//             case 'a':
//             case 'e':
//             case 'i':
//             case 'o':
//             case 'u':
//                 switch (second_vowel) {
//                     case 'a':
//                     case 'e':
//                     case 'i':
//                     case 'o':
//                     case 'u':
//                         count++
//                         break;
//                 }
//                 break;
//         }
//     }
//     return count;
// }


// let user_input = prompt("Enter a sentence")
// let double_vowels = count_double_vowels(user_input)

// alert(double_vowels)


// Question 8
// function to_meters(km) {
//     return km * 1000
// }

// function to_feet(km) {
//     return km * 3280.84
// }

// function to_inches(km) {
//     return km * 39370.1
// }

// function to_centimeters(km) {
//     return km * 100000
// }
// function main_function() {
//     let km = +prompt("Enter distance between two cities (in km):");

//     let meters = to_meters(km)
//     let feet = to_feet(km)
//     let inches = to_inches(km)
//     let centimeters = to_centimeters(km)


//     alert(
//         "Distance in different units:\n" +
//         "Meters: " + meters + "\n" +
//         "Feet: " + feet + "\n" +
//         "Inches: " + inches + "\n" +
//         "Centimeters: " + centimeters
//     );
// }

// main_function()


// Question 9
// function calculate_overtime(hours_worked) {
//     let overtimerate = 12
//     let standardhours = 40
//     let overtimehours = 0
//     let overtimepay = 0

//     if (hours_worked > standardhours) {
//         overtimehours = hours_worked - standardhours
//         overtimepay = overtimehours * overtimerate
//     }
//     return overtimepay
// }

// let hours_worked = parseInt(+prompt("Enter total hours worked by the employee:"))
// let pay = calculate_overtime(hours_worked)

// alert(`Overtime pay of the employee is : Rs${pay}`);



// Question 10
// function calculate_notes(amount) {
//     let hundreds = 0
//     let fifties = 0
//     let tens = 0

//     hundreds = Math.floor(amount / 100)
//     amount = amount % 100

//     fifties = Math.floor(amount / 50)
//     amount = amount % 50

//     tens = Math.floor(amount / 10)
//     amount = amount % 10

//     return { hundreds, fifties, tens, remainder: amount }
// }
// let amount = parseInt(prompt("Enter amount to withdraw (in multiples of 10):"));

// let notes = calculate_notes(amount);

// if (notes.remainder !== 0) {
//     alert("Cannot withdraw this amount using available denominations!");
// } else {
//     alert(
//         "Currency notes to be given:\n" + "100s : " + notes.hundreds + "\n" + "50s : " + notes.fifties + "\n" + "10s : " + notes.tens);
// }





// Events
// Question 1

// function link(){
//     alert("Hello Wellcome to my Website!")
// }

// Question 2
// function image() {
//     alert("Thanks for buying phone from us")
// }


// Question 4
// function changeImage() {
//     document.getElementById("myImage").src = "https://phonebolee.com/images/largepic/large_apple-iphone-17-pro_2.jpg";
// }

// function resetImage() {
//     document.getElementById("myImage").src = "https://phonebolee.com/images/largepic/large_apple-iphone-17-pro-max_3.jpg";
// }



// Question 5
// let counter = 0;
// function increase() {
//     counter++; 
//     document.getElementById("counterValue").innerText = counter; 
// }
// function decrease() {
//     counter--; 
//     document.getElementById("counterValue").innerText = counter; 
// }

