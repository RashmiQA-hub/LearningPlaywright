let APIresponse = [200, 201, 404, 500, 404, 200, 503]

let successResponse = APIresponse.every(code => code > 200 && code <= 299)
console.log(successResponse)

//find firdt non sucess code

let firstUnsucessCode =APIresponse.find(code => code < 200 || code > 299)
console.log(firstUnsucessCode)



// get all unique codes
//set is used for to get the unique value

let uniqueCode = [...new Set(APIresponse.filter(code=> code < 200 || code > 299))]
console.log(uniqueCode)