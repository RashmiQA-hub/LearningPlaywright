let fruits =[] //empty array
console.log(fruits)


let fruits1 = ["apple","banana","mango"] // count of elements in array is 3 and index of elements is 0,1,2
console.log(fruits1)

let arr =[10,11,12,13,14,15]
console.log(arr)


console.log(arr.length)//to check the length of array we can use length property ,lenght is a property and whereever you are using property you dont need to use () brackets, ()this is function
console.log(arr[1])
console.log(arr[7]) //undefined because index 7 is not present in the array

let test_result = ["pass" , "fail", "pass", "skip"]
test_result[1] = "block" // changing the value of index 1 from fail to block
console.log(test_result)

let mixed_array = [1,"hello", true , null , undefined, 10.5]
console.log(mixed_array)
//its heterogeneous array because it contains different types of data types


//new array can be created using new keyword
let new_array = new Array(3) // it will create an array of length 3 with empty values
console.log(new_array)


let test=Array.of("pass","left","right")
console.log(test)



let char = Array.from("hello")
console.log(char)

console.log(fruits1.at(-1))