// 1. Rotate String Comparison
// Problem:
// Write a function that checks whether one string is a rotation of another.
// Rotation means you can shift characters from the start to the end.
// Input:
// str1 = "waterbottle"
// str2 = "erbottlewat"

// Output:
// true

function isRotation(str1, str2) {
    if (str1.length !== str2.length){
        return false;
    }
    const concatenated = str1 + str1;
    return concatenated.includes(str2);
}
const str1 = "waterbottle";
const str2 = "erbottlewat";
console.log(isRotation(str1, str2));








// 3. Longest Substring Without Repeating Characters
// Problem:
// Given a string s, find the length of the longest substring without repeating characters.
// Example 1:
// Input: "abcabcbb"
// Output: 3
// Explanation: The answer is "abc", with length 3.


function LongestSubstring(s) {
    let maxlength = 0;
    let start = 0;
    const indexMap = new Map();
    for (let i = 0; i < s.length ; i++) {
        if (indexMap.has(s[i]) && indexMap.get(s[i]) >= start) {
            start = indexMap.get(s[i]) + 1;
        }
        indexMap.set(s[i], i);
        maxlength = Math.max(maxlength, i - start + 1);
    }
    return maxlength;
}
const s = "abcabcbb";
console.log(LongestSubstring(s));






// Example 2:
// Input: "bbbbb"
// Output: 1
// Explanation: The answer is "b".




function LengthOfSubstring(l) {
    let length = 0;
    let start = 0;
    let indexMap = new Map();
    for (let i = 0; i < l.length; i++) {
        if (indexMap.has(l[i]) && indexMap.get(l[i]) >= start) {
            start = indexMap.get(l[i]) + 1;
        }
        indexMap.set(l[i], i);
        length = Math.max(length, i - start + 1);
    }
    return length;
}

let l = "bbbbb";
console.log(LengthOfSubstring(l));