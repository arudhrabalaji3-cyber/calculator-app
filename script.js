const display=document.getElementById("display");
const operators=['+','-','*','/','.'];
const numbers=['1','2','3','4','5','6','7','8','9','0'];
let justCalculated=false;

function append(input){
    
    let parts = display.value.split(/[+\-*/]/);
    let currentNumber = parts[parts.length - 1];
    if(display.value === "" && ['+','*','/'].includes(input))
    return;
    if(operators.includes(input) && operators.includes(display.value.slice(-1)))
        return;
    if (input === '.' && currentNumber.includes('.'))
        return;
   
    if(numbers.includes(input) && justCalculated==true)
        clearDisplay();
    if(operators.includes(display.value.slice(-1)) && numbers.includes(input))
    {
        display.value+=input;
        eval(display.value);
        justCalculated=false;
        return;
    }
    display.value+=input;
    justCalculated=false;
}
function calculateAnswer(){
    try{
    display.value=eval(display.value);
    justCalculated=true;
    }
    catch(error)
    {
        display.value="error";
    }
}
function clearDisplay(){
    display.value="";
}

function backspace(){
    display.value=display.value.slice(0,-1);
}

document.addEventListener("keydown", function(e) {
    let key = e.key;
    if (key === "Enter" || key === "=") key = "enter";
    if (key === "Backspace") key = "backspace";
    let button = document.querySelector(`[data-value="${key}"]`);
    if (button) 
    {
    button.classList.add("active");

    setTimeout(() => {
        button.classList.remove("active");
    }, 100);
    }
    if(key === "enter") 
        calculateAnswer();

    else if(key === "backspace") 
        backspace();

    else if(numbers.includes(key) || operators.includes(key)) 
        append(key);

    else 
        return;
    
});

