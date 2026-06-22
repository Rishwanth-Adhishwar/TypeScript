"use strict";
{
    let localVar = 20;
    // Valid access
    console.log("Inside block:", localVar);
}
// Invalid access
// localVar is created inside the block, so we cannot use it outside
//console.log(localVar);
