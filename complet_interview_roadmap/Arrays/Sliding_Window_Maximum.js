
// Brute Force Approach
// function maxSlidingWindow(arr, k) {
//     let result = [];

//     for (let i = 0; i <= arr.length - k; i++) {
//         let max = arr[i];

//         for (let j = i; j < i + k; j++) {
//             if (arr[j] > max) {
//                 max = arr[j];
//             }
//         }

//         result.push(max);
//     }
//     return result;
// }
// console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)); // Output: [3, 3, 5, 5, 6, 7]


// Use a Deque (Double Ended Queue).
function maxSlidingWindow(nums, k) {

    // return new Array(nums.length);
    let deque = new Array(nums.length);
    let head = 0;
    let tail = 0;
    let result = [];

    for (let i = 0; i < nums.length; i++) {

        // Remove expired indices
        if (head < tail && deque[head] <= i - k) {
            head++;
        }

        // Remove smaller elements
        while (head < tail && nums[deque[tail - 1]] <= nums[i]) {
            tail--;
        }

        deque[tail++] = i;

        // Get maximum
        if (i >= k - 1) {
            result.push(nums[deque[head]]);
        }
    }

    return result;
}

console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));// Output: [3, 3, 5, 5, 6, 7]