
// 1. Array to String

console.log("Array to String");
let arr = ["H", "U", "Z"];
let result = "";

for (let i = 0; i < arr.length; i++) {

  result = result + arr[i];

  if (i < arr.length - 1) {
    result = result + ",";}}

console.log("Old Array:",arr);
console.log("Updated Array:",result);
console.log("              ");

// String to Array

console.log("String to Array");
let str = "H,U,Z";
let newArray = [];
let value = "";

for (let i = 0; i < str.length; i++) {

  if (str[i] != ",") {

    value = value + str[i];} 
  else {

    newArray[newArray.length] = value;
    value = "";}}

newArray[newArray.length] = value;
console.log("Old String:",str);
console.log("Updated String:",newArray);
console.log("              ");


// 2. Ascending Sort
console.log("Ascending Sort");
let numbers = [5, 2, 9, 1];
console.log("Old Array:",numbers);

for (let i = 0; i < numbers.length; i++) {

  for (let j = i + 1; j < numbers.length; j++) {

    if (numbers[i] > numbers[j]) {

      let temp = numbers[i];
      numbers[i] = numbers[j];
      numbers[j] = temp;
    }}}

console.log("Ascending:",numbers);
console.log("              ");

// Descending Sort

console.log("Descending Sort");
let nums = [5, 2, 9, 1];
console.log("Old Array:",nums);

for (let i = 0; i < nums.length; i++) {

  for (let j = i + 1; j < nums.length; j++) {

    if (nums[i] < nums[j]) {

      let temp = nums[i];
      nums[i] = nums[j];
      nums[j] = temp;
    }}}

console.log("Descending:",nums);
console.log("              ");

// 3. Replace Word

console.log("Replace Word");
let text = "My name is abdul. my full name is abdul Ahmed";

let target = "abdul";
let replaceWith = "Huzaifa";

let finalText = "";
let word = "";

for (let i = 0; i < text.length; i++) {

  if (text[i] != " " && text[i] != ".") {

    word = word + text[i];} 
    else {

    if (word == target) {
      finalText = finalText + replaceWith;
    } else {
      finalText = finalText + word;
    }

    finalText = finalText + text[i];

    word = "";}}

if (word == target) {
  finalText = finalText + replaceWith;
} else {
  finalText = finalText + word;
}
console.log("Old Sentence:",text);
console.log("Updated Sentence:",finalText);