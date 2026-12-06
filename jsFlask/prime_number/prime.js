const numberInput = document.getElementById("number");
const resultOutput = document.getElementById("result");
const button = document.getElementById("check");

async function checkNumber() {
    const params = new URLSearchParams({
        number: numberInput.value
    });
    const url= `/prime_number?${params}`;
    const response= await fetch(url);
    const data= await response.json();
    resultOutput.textContent= data.Number+" is prime: "+data.isPrime;
}
button.addEventListener("click", checkNumber)