// question no1

// var array = [[], [], []];
// console.log(array)

// question no2

// var length = [
//   [1, 2, 3],
//   [1, 0, 1],
//   [2, 0, 1], 
// ];
// console.log(length)

// question no3

// for (var i = 1; i <= 10; i++) {
//   console.log(i); 
// }

// question no4

// var table = +prompt("enter a table number");
// var count = +prompt("enter a table length");

// for (var i = 1; i <= count; i++){
//     console.log(table + " x " + i + " = " + (table * i));
// }

// question no5

// var fruits = ["apple", "banana", "mango", "orange", "strawberry"]
// console.log(fruits)

// question no6
// AI se kia hai samajh nh araha tha ye mjhe

// for (var i = 1; i <= 15; i++){
//     console.log(i)
// }

// for (var i = 10; i >= 1; i--){
//     console.log(i)
// }

// for (var i = 0; i <= 30; i += 2){
//     console.log(i)
// }

// for (var i = 1; i < 20; i += 2){
//     console.log(i)
// }

// for (var i = 2; i <= 30; i += 2){
//     console.log(i)
// }

// question no7

// var firstName = prompt("Enter your first name")
// var lastName = prompt("Enter your last name")
// var fullName = firstName + " " + lastName;
// alert("Hello " + fullName + " Welcome to JS")

// question no8

// var phone = prompt("Enter your favourite mobile")
// var length = phone.length;
// console.log("your favourite phone is", phone)
// console.log("length of string", length)

// question no9

// var country = "pakistan";
// var index = country.indexOf("n");
// document.write("string " + country + "<br>")
// document.write("index of 'n' " + index)

// question no 10

// var hello = "Hello World";
// var index = hello.lastIndexOf("l")
// document.write("the last index of  'l' in 'Hello World' is ", index)

// question no11

// var country = "pakistani"
// var index = country.indexOf("i")
// document.write("the index of 'i' ", index)

// question no11

// var city = "Hyderabad"
// var change = city.replace("Hyder", "Islam")
// document.write("city " + city + "<br>")
// document.write(" after change " + change)

// question no 12

// var message = "Ali and sami are best friend. they play cricket and football together."
// var convert = message.replace(/and/g, "&")
// document.write(convert)

// question no 13

// var string = "786"
// document.write("value " + string + "<br>")
// document.write("type " + typeof string + "<br>")

// var num = Number(string);

// document.write("value " + num + "<br>")
// document.write("type " + typeof num + "<br>")

// question no 14

// var change = prompt("enter your favourite things")
// var convert = change.toUpperCase()
// console.log(convert)

// question no 15
// AI se kia hai samajh nh araha tha 

// var str = prompt("enter a string")
// var string = str.toLowerCase().split(" ") .map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
// console.log("user input", str)
// console.log("title case", string)

// question no 16

// var num = 35.36
// var numChange = num.toString()
// var result = numChange.replace(".", "")
// document.write("Number " + num + "<br>")
// document.write("result " + result)

// question no 17

// var num = parseFloat(prompt("Enter a positive number"))
// var roundOff = Math.round(num)
// var floorValue = Math.floor(num)
// var ceilValue = Math.ceil(num)

// document.write("Number " + num + "<br>")
// document.write("round off value " + roundOff + "<br>")
// document.write("floor value " + floorValue + "<br>")
// document.write("ceil value " + ceilValue)

// // question no 18

// var num = parseFloat(prompt("Enter a negative number"))
// var roundOff = Math.round(num)
// var floorValue = Math.floor(num)
// var ceilValue = Math.ceil(num)

// document.write("Number " + num + "<br>")
// document.write("round off value " + roundOff + "<br>")
// document.write("floor value " + floorValue + "<br>")
// document.write("ceil value " + ceilValue)

// qquestion no 19

// var num = -4
// var value = Math.abs(num)
// document.write("the absolute value off " + num + " is " + value)

// questiob no 20

// var game = Math.floor(Math.random() * 10) + 1;
// document.write("Random dice value " + game)

// question no 21

// var game = Math.floor(Math.random() * 2)
// if(game === 0){
//     document.write("random game value: head")
// }else{
//     document.write("random game value: tail")
// }

// question no 22

// var randomNum = Math.floor(Math.random() * 100) + 1;
// document.write("random number betwwn 1 to 100: " + randomNum)

// question no 23

// var weigth = prompt("enter your weigth in kg")
// var num = parseFloat(weigth)
// if(!isNaN(num)){
//     document.write("the weigth of user is: " + num + " " + "kg")
// }else{
//     document.write("invalid input")
// }

// question no 24

// var game = Math.floor(Math.random() * 10) + 1;
// var choose = prompt("choose a number 1 to 10")
// if(game === choose){
//     alert("winner!")
// }else{
//     alert("you choose a wrong number " + game)
// }
