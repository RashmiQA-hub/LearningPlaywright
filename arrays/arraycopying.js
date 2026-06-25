//copying
//shallow copy - original wil remain change it will not change


let original = [1,2,3,4,5,6]

let copy1= [...original] // spread
console.log(copy1)


let copy2 = original.slice()
console.log(copy2)

let copy3= Array.from(original)
console.log(copy3)