function domath (operator){
//box say number outahy//
let num1= Number(document.getElementbyId ("num1").value);
let num2= Number(document.getElementbyId ("num2").value);
let result;
//arithematic opertors ka istamal//
if(operator==='+'){
    result = num1 +num2;
    console.log("Result"+num1+"+" +num2+"="+result);
}
else if(operator==='-'){
    result = num1 -num2;
    console.log("Result"+num1+"-" +num2+"="+result);
}
else if(operator==='*'){
    result = num1 *num2;
    console.log("Result"+num1+"*" +num2+"="+result);
}
else if(operator==='/'){
    result = num1 /num2;
    console.log("Result"+num1+"/" +num2+"="+result);
}













}