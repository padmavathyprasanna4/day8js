// Reverse a given string
function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString("JavaScript")); // Output: "tpircSavaJ"
console.log(reverseString("hello")); // Output: "olleh"