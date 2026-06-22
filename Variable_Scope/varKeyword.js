"use strict";
function someFn() {
    if (true) {
        var localVar = 1000;
        console.log(localVar);
    }
    console.log(localVar);
    function nested() {
        console.log(localVar);
    }
    nested();
}
someFn();
//if we use were we can access it inside function all place,but let we can able to use inside only that block
