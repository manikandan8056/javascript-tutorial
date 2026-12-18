// Brute Force Approach

// function longestConsecutive(nums) {

//     if (nums.length === 0) return 0;

//     nums.sort((a, b) => a - b);

//     let longest = 1;
//     let current = 1;

//     for (let i = 1; i < nums.length; i++) {

//         if (nums[i] === nums[i - 1]) {
//             continue;
//         }

//         if (nums[i] === nums[i - 1] + 1) {
//             current++;
//         } else {
//             longest = Math.max(longest, current);
//             current = 1;
//         }
//     }

//     return Math.max(longest, current);
// }

// console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // Output: 4

// Optimal Approach – HashSet
function longestConsecutive(arr){
    if (arr.length === 0) return 0;
    let set = new Set(arr);
    let longest = 0;
    for(let i of set){
        // Check sequence starting point
        if(!set.has(i-1)){
            let currentNum = i;
            let count = 1;
            // Find consecutive numbers
            while(set.has(currentNum+1)){
                currentNum++
                count++
            }
            longest = Math.max(longest, count)
        }
    }
    return longest;
}
console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));// Output: 4