const counterElement  = document.getElementById('counter');

const PlusBtn = document.getElementById('PlusBtn');
const minusBtn = document.getElementById('minusBtn');

// samee variable 
let counter = 0;

const updateCounter = () => {

counter = counter  + 1;
counterElement.textContent = counter;
}

PlusBtn.addEventListener('click' ,()=> {
    //console.log('clicked')


counter = counter  + 1;
counterElement.textContent = counter;

if(counter >= 10){
    PlusBtn.setAttribute(`disabled`,true);
}else{
    PlusBtn.removeAttribute('disabled', false)
}
});




minusBtn.addEventListener('click', () =>{
   // console.log('clickiii')
counter = counter -1;
counterElement.textContent = counter;

if(counter <= 0){
    minusBtn.setAttribute(`disabled`, true)
}else{
    minusBtn.removeAttribute(`disabled`, false)
}



})