let sentence = prompt("Enter a Sentence: ");

let input = prompt("Input Substring you want to check");

let count = Number(0);
let a=Number();

let message ="";

let wordToReplace = prompt("Enter Word you want to replace:");
let replacingWord = prompt("Enter the word you want to replace with:");

let replacedSen = ""


// to check no of words

 let words=sentence.trim().split(" ")

for(let i=0; i<words.length;i++){
    if(words[i]!="")
        count+=1
}
console.log(count)

if(sentence==""){
    count = 0
    message = "Please Pass a Sentence First"
    replacedSen=""
}


// to check presence of substring
if(sentence.includes(input)){
   message = `Yes, Input sentence have '${input}' in it`
}
else{
    message = `No, Input sentence do not have '${input}' in it`
}


// to replace one word

replacedSen = sentence.replace(wordToReplace,replacingWord)



let Output = (`No. of Words = ${count}<br>Sentence with Replaced Word: ${replacedSen}<br>${message}`);
document.getElementById("output").innerHTML = Output

