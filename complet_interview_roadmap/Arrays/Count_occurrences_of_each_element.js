function countOccurence(arr){
    let countOccur = {};

    for(let i of arr){
        countOccur[i] = ((countOccur[i] || 0 ) + 1)
    }
    return countOccur;
}

// function charFrequency(str) {
//     let frequency = {};
//     for(let char of str){
//         frequency[char] = ((frequency[char] || 0) + 1)
//     }
//     return frequency;
// }
// function charFrequency(str){
//     let frequency = new Map();
//     for(let char of str){
//         frequency.set(char, (frequency.get(char) || 0) + 1 )
//     }
//     return Object.fromEntries(frequency);
// }
function charFrequency(str){

    let result = {};
    for(let i = 0; i < str.length; i++){
        let count = 0;

        for(let j = 0; j < str.length; j++){
            if(str[i] == str[j]){
                count++
            }
        }
        result[str[i]] = count
    }
    return result;
}
console.log(charFrequency("javascript")); // { j: 1, a: 2, v: 1, s: 1, c: 1, r: 1, i: 1, p: 1, t: 1 }
// console.log(countOccurence([1,2,2,1,4,6,7,4,7,8,9]))