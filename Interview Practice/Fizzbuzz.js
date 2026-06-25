//write a program that print number from 1 to 100
//however for multiple of 3 print fizz instead of the number
//and for multiple of 5 print buzz for Number
// that are multiple of both 3 and 5 print fizz buzz


for (let i=1 ; i<=100; i++)
{
    if (i%3===0 && i%5===0){
        console.log(i + " its fizzBuzz")
    }
    else if (i%3===0)
    {
        console.log(i + " its fizz")
    }
    else if (i%5 ===0)
    {
        console.log(i + " its buzz")
    } else
    {
        console.log(i)
    }
}