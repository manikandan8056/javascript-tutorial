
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


// Use a Deque (Double Ended Queue)
function maxSlidingWindow(arr, k) {

    let deque = new Array(arr.length); // [ <8 empty items> ]
    let head = 0;
    let tail = 0;
    let result = [];

    for(let i = 0; i < arr.length; i++){

        // Remove expired indices
        if(head < tail && deque[head] <= i - k){
            head++;
        }

        // Remove smaller elements
        while(head < tail && arr[deque[tail - 1]] <= arr[i]){
            tail--;
        }
        
        deque[tail++] = i;
        console.log("deque:", deque, "head:", head, "tail:", tail);

        // Get maximum
        if(i >= k - 1){
            result.push(arr[deque[head]]);
        }
    }

    return result;
}

console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));// Output: [3, 3, 5, 5, 6, 7]