//push to add value in end of array

let arr =[1,2,3,4]

arr.push(5)
console.log(arr)

//pop to remove value from end 0f array

arr.pop()
console.log(arr)


//to add value in the beginning of array we can use unshift method
arr.unshift(0)
console.log(arr)

//to remove value from the beginning of array we can use shift method
arr.shift()
console.log(arr)




//splice method is used to add or remove value from any index of array

let arr1 = [1,2,3,4,5]

arr1.splice(2,2) // it will remove 2nd index value from array
console.log(arr1)
// [ 1, 2, 5 ]

arr1.splice(2,0,10) // it will add 10 at index 2 and remove 0 value from index 2
console.log(arr1) 

let arrr = [1,2,3,4,5]

arrr.splice(1,2,10,20) // it will remove 2 values from index 1 and add 10 and 20 at index 1
console.log(arrr)

let browsers = ["chrome","firefox", "safari","edge"]
console.log(browsers.length)
console.log(browsers)

browsers.pop()
console.log(browsers)

let removed = browsers.shift()
console.log(removed)
console.log("jdsgkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk")
console.log(browsers)


for (i=0; i< browsers.length; i++)

    {
        console.log(browsers[i])

        if (browsers[i] === "firefox")
        {

            console.log("firefox is present in the array")
        }
    }
