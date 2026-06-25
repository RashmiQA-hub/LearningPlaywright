//checking of the array
//it is something as array only

let result = Array.isArray([1,2,3])
console.log(result) //it always gives boolean value

let result1 =Array.isArray("a")
console.log(result1)


//every and some
let r =[80,90,100].every(s=> s>70)
console.log(r)

let r1 = [78,79,80].some (s=> s < 70)
console.log(r1)
