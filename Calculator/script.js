//

const display = document.getElementById("display");
;


//there are 3 function 
//1 display  2. calculate 3.  clear dislpaly

function appendToDisplay(input){
 display.value += input;
}



function clearDisplay(){

   display.value ="";
}

function calculate(){
    try{
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
