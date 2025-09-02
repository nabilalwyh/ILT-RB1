function main(){
    let numberValue = localStorage.getItem("numberValue")

    const number = document.getElementById("number");
    const increaseButton = document.getElementById("increaseButton");
    const decreaseButton = document.getElementById("decreaseButton");

    function displayNumber(){
        number.innerText = numberValue;
    }

    function saveNumber(){
        localStorage.setItem("numberValue", numberValue)
    }

    increaseButton.addEventListener("click", () =>{
        numberValue++;
        displayNumber();
        saveNumber();
    })

    decreaseButton.addEventListener("click", () => {
        numberValue--;
        displayNumber();
        saveNumber();
    });

    displayNumber();
}

document.addEventListener("DOMContentLoaded", main);