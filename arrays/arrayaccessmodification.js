let arr = [1,2,3,4,5]
arr[3] =20 // changing the value of index 3 from 4 to 20

console.log(arr)


let statuses = ["pass","fail","skip"]
statuses[1] = "block"
console.log(statuses)

console.log(statuses.at(-1)) // it will give the last element of the array which is skip
console.log(statuses.length)