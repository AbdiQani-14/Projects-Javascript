const counterElement = document.getElementById('counter');

const IncreaseBtn = document.getElementById('increaseBtn');

const  DecreaseBtn  = document.getElementById('decreaseBtn');

let counter = 0;

increaseBtn.addEventListener('click', ()=> {
    //console.log("clikeed")
    counter = counter  + 1;
    counterElement.textContent = counter;

    if(counter >= 10){
       IncreaseBtn.setAttribute('disabled', true) 
    }else {
        IncreaseBtn.removeAttribute('disabled', false)
    }


})





decreaseBtn.addEventListener('click', ()=> {
    //console.log("cliked")

    counter = counter  - 1;

    counterElement.textContent = counter;

    if(counter <= 0){
        DecreaseBtn.setAttribute('disabled',true)
    }else{
        DecreaseBtn.removeAttribute('disabled', false)
    }
})