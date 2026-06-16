let isLoggedin =true
let userRole=""

if(isLoggedin) {

    if(userRole === "admin"){
        console.log("admin can do all the things")
    }
    else if(userRole === "editor"){
        console.log("editor can only edit the content")
    }
    else if(userRole === "viewer"){
        console.log("viewer can only view the content")
    } else {
        console.log ("unknown user role")}

}

else {
    console.log("please you are not logged in yet")
}