if ("hello") console.log("string is truthy")
if (123)console.log("number is truthy")
if({}) console.log ("empty object is truthy")
if([]) console.log ("empty array is truthy")

//false results in following cases


if("") console.log("wont print")
if(null) console.log("wont print")
if(undefined) console.log("wont print")
if(NaN) console.log("wont print")
if(0) console.log("wont print")