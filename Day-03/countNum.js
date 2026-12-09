function countWords(str) {
    
    
    let trimStr = str.trim();
    if(trimStr.length === 0 ) return 0;

    return trimStr.split(/\s+/).length


}

console.log(countWords("I love JavaScript"));
console.log(countWords("Hello world"));
console.log(countWords("  Hello world  "));
console.log(countWords("Hello    world"));
console.log(countWords("Hello"));
console.log(countWords(""));
console.log(countWords(" "));
