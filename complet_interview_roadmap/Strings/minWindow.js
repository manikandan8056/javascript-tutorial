
function minWindow(s, t) {

    if (t.length === 0 || t.length > s.length) {
        return "";
    }

    const frequency = new Map();

    for (let char of t) {
        frequency.set(
            char,
            (frequency.get(char) || 0) + 1
        );
    }

    let left = 0;
    let required = t.length;

    let minLength = Infinity;
    let start = 0;

    for (let right = 0; right < s.length; right++) {

        const rightChar = s[right];

        if (frequency.has(rightChar)) {

            if (frequency.get(rightChar) > 0) {
                required--;
            }

            frequency.set(
                rightChar,
                frequency.get(rightChar) - 1
            );
        }

        while (required === 0) {

            const windowLength = right - left + 1;

            if (windowLength < minLength) {
                minLength = windowLength;
                start = left;
            }

            const leftChar = s[left];

            if (frequency.has(leftChar)) {

                frequency.set(
                    leftChar,
                    frequency.get(leftChar) + 1
                );

                if (frequency.get(leftChar) > 0) {
                    required++;
                }
            }

            left++;
        }
    }

    return minLength === Infinity? "" : s.substring(start, start + minLength);
}

console.log(minWindow("ADOBECODEBANC", "ABC")); // BANC
