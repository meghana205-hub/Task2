function add(){
    operation="add"
}
function mul(){
    operation="mul"
}
function ans(){
    var a=Number( document.getElementById("num1").value);
    var b=Number( document.getElementById("num2").value);
    if(operation==="add"){
        document.getElementById("result").innerText=a+b;;
    }
    else if(operation==="mul"){
        document.getElementById("result").innerText=a*b; 
    }
}