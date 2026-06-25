//sort array

let fruits = ["papaya","dragon","banana","apple","cherry"]
console.log(fruits.sort()) // called laxical

let nums = [10,1,21,2]
nums.sort()
console.log(nums) // this means this sort() only applicable for string and not for the numbers..
//  in this case it will not work as required , so for that we need to follow below code

nums.sort((a,b) => a-b)
console.log(nums)


// for decending order
nums.sort((a,b) => b-a)
console.log(nums)

