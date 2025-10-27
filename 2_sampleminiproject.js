// word counter function
function wordCounter(sentence) {
    if (sentence.trim().length === 0) {
        return 0;
    } else {
        return sentence.trim().split(" ").length;
    }
}
let sentence = "This is a Good day";
console.log(wordCounter(sentence)); 