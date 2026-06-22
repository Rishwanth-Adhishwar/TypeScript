"use strict";
//auto-increment not work in String enum
var empStatus;
(function (empStatus) {
    empStatus["ACTIVATE"] = "ACT";
    empStatus["INACTIVE"] = "INACT";
    empStatus["ONHOLD"] = "HLD";
    empStatus["ONSTOP"] = "STOP";
})(empStatus || (empStatus = {}));
console.log(empStatus);
