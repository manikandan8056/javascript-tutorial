
// function isPalindrom(str){
//     let reverseStr = str.split().reverse().join()
//     if(reverseStr === str){
//         return true;
//     }
//     else{
//         return false;
//     }
// }
// function isPalindrom(str){
//    let reverse = str.split("").reverse().join("")
//    if(str == reverse){
//     return "Palindrom"
//    }
//    else{
//     return "not a palindrom"
//    }
// }
// function isPalindrom(str){
//     let reverse = "";
//     for(let i = str.length-1; i >= 0; i--){
//         reverse +=str[i]
//     }
//     if(reverse === str){
//         return true;
//     }
//     else{
//         return false
//     }
// }

function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;

    while (left < right) {

        if (str[left] !== str[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}

console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello"));   // false

console.log(isPalindrom("racecar"));
console.log(isPalindrom("madam"));
console.log(isPalindrom("hello"));