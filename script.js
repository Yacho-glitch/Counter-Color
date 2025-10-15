let count = document.getElementById('count');
let decreaseBtn = document.getElementById('decrease');
let resetBtn = document.getElementById('reset');
let increaseBtn = document.getElementById('increase');

let num = 0;

const updateColor = () => {

    count.classList.remove('text-green-500', 'text-red-500','text-gray-500');


    if (num === 0) {
        count.classList.add('text-green-500');
    } else if (num > 0) {
        count.classList.add('text-gray-500');
    } else {
        count.classList.add('text-red-500');
    }
}

increaseBtn.addEventListener('click', function() {
    num += 1;
    count.textContent = num;
    updateColor();
})

decreaseBtn.addEventListener('click', function() {
    num -= 1;
    count.textContent = num;
    updateColor();
})
 
resetBtn.addEventListener('click', function() {
    num = 0;
    count.textContent = num;
    updateColor();
})

updateColor();