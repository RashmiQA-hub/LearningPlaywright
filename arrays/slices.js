//slicing and combining

let arr = [1,2,3,4,5]

//slice (start,end-1) - return new array ,does not mutate
//end -1 suppose arr.slice(1,3) means from index 1 to 3-1 (always -1 from end index) that is 2 in this case

console.log(arr.slice(1,3))

console.log(arr.slice(-2)) // this will start indexing from last till -2
//answer in this case should be 4,5

 
console.log(arr.slice(2)) // if you doesnt mention the end then it will take all the index until end
//in this case only start is mentioned

console.log(arr.slice(0)) // it will print all the indexs or values from array

//also in case of -5 all the indexs or values from array it will print

console.log(arr.slice(-5))

//if we take out of index value so in that case it will take you until last value and it will not through an exception

console.log(arr.slice(2,5)) // this out of index value will give values from index2 till the end


//concatinate = combining the array

let a = [1,2,3]
let b= [4,5]

let c = a.concat(b,[6,7])
let d=a.concat(b)

console.log (c)
console.log(d)


//spread (modern way) - concatinate

let e = [...a, ...b]
console.log(d)

//join - you can convert array into string 


let s = ["pass" , "fail", "skip"].join (" , ")
console.log(s)



