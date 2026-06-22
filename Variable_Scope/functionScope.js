"use strict";
function showScope() {
    let fnVar = 10;
    console.log("Inside function:", fnVar);
    if (true) {
        console.log("Inside if block:", fnVar);
    }
}
showScope();
// Invalid access
//console.log(fnVar);
