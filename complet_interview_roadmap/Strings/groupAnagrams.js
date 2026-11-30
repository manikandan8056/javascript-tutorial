function groupAnagrams(arr) {
    const map = new Map();

    for (let str of arr) {
        // Sort characters to create a common key
        let key = str.split("").sort().join("");

        if (!map.has(key)) {
            map.set(key, []);
        }

        map.get(key).push(str);
    }
    // return map //  Map(3) { 'ab' => [ 'ab', 'ba' ], 'BPaoprr' => [ 'BarProp' ], 'abc' => [ 'abc' ] } 
    // return map.values(); // [Map Iterator] { [ 'ab', 'ba' ], [ 'BarProp' ], [ 'abc' ] }
    return Array.from(map.values()); // [ [ 'ab', 'ba' ], [ 'BarProp' ], [ 'abc' ] ]
    
}

console.log(groupAnagrams(["ab", "BarProp", "abc", "ba"])); // [["ab", "ba"], ["BarProp"], ["abc"]]