// ⏰ Problem Set (Core JS Based
// Q1. Reverse String
function revStr(str) {
  return str.split("").reverse().join("");
}
console.log(revStr("hello"));
console.log(revStr("java"));

// Q2. Find Maximum Number
function maxNum(arr) {
  let max = arr[0];
  for (let val of arr) {
    if (val > max) {
      max = val;
    }
  }
  return max;
}
console.log(maxNum([130, 45, 350, 90, 78]));

// Q3. Count Vowels
function countVowels(str){
    let count = 0
    for(let val of str){
        if(val === 'a' || val === 'e' || val === 'i' || val === 'o' || val === 'u'){
            count++
        }
    }
    return count
}
console.log(countVowels('apple'))

// Q4. Merge Arrays (Spread Operator)
let arr1 = [1,2,3,4,5,6]
let arr2 = [7,8,9,10]
let mergeArr = [...arr1,...arr2]

// Q5. Destructuring Practice
let fruits = ["Apple", "Banana", "Mango", "Orange"];
let [first,second] = fruits

// Q6. Remove Duplicates from Array
function uniqueArr(arr) {
  let uniqueEle = []
  for(let val of arr){
    if(!(uniqueEle.includes(val))){
      uniqueEle.push(val)
    }
  }
  return uniqueEle
}
console.log(uniqueArr([1,2,2,3,4,5,6,6,7,7,8]))

// Q7. Palindrome Check
function isPalindrome(str) {
  let rev = ''
  for(let i = str.length-1; i >= 0; i--){
    rev += str[i]
  }
  if(str === rev) return true
  else return false
}
console.log(isPalindrome('level'))

// Q8. Character Frequency Counter
function checkFre(str) {
  let fre = {}
  for(let char of str){
    if(fre[char]){
      fre[char]++
    }else{
      fre[char] = 1
    }
  }
  return fre
}
console.log(checkFre('apple'))