// Brute Force
// function findDuplicates(arr){

//     let seen = [];
//     let duplicateValue = [];

//     for(let i = 0; i < arr.length; i++){
//         if(!seen.includes(arr[i])){
//             seen.push(arr[i])
//         }
//         else{
//             duplicateValue.push(arr[i])
//         }
//     }
//     return duplicateValue;
// }

// function findDuplicates(arr){
//     let seen = new Set();
//     let duplicate = new Set();

//     for(let i of arr){
//         if(seen.has(i)){
//             duplicate.add(i)
//         }
//         else{
//             seen.add(i)
//         }
//     }
//     return [...duplicate];
// }
// console.log(findDuplicates([1,2,3,2,4,5,1,6,5])); // [ 2, 1, 5 ]
// function findDuplicates(arr){
//     let seen = [];
//     let duplocate = [];
//     for(let i = 0; i < arr.length; i++){
//         if(!seen.includes(arr[i])){
//             seen.push(arr[i]);
//         }
//         else{
//             duplocate.push(arr[i])
//         }
//     }
//     return duplocate;
// }
function findDuplicates(arr){
    let seen = new Set();
    let duplicate = new Set()
    for(let i of arr){
        if(seen.has(i)){
            duplicate.add(i)
        }
        else{
            seen.add(i)
        }
    }
    return [...duplicate];
}

// function findDuplicates(arr){
//     let frequency = {}
//     let result =[];
//     for(let i of arr){
//         if(frequency[i]){
//             frequency[i]++
//         }
//         else{
//             frequency[i] = 1;
//         }
//     }
//     // return frequency;
//     for(let j in frequency){
//         if(frequency[j] > 1){
//             result.push(Number(j))
//         }
//     }
//     return result;
// }
console.log(findDuplicates([1, 2, 3, 4, 2, 5, 3, 6, 1])); //[ 1, 2, 3 ]