const billInput = document.getElementById('billAmount') as HTMLInputElement;
const tipSelect = document.getElementById('tipPercentage') as HTMLInputElement;
const calculateButton = document.getElementById('calculateButton') as HTMLButtonElement;
const displayArea = document.getElementById('displayArea') as HTMLDivElement;

// if (!input || !button || !display) {
//     throw new Error("Could not find one or more elements in the DOM");
// }
// button.addEventListener('click', () => {
//     display.textContent = input.value;
//     console.log('Button clicked!');
// });
calculateButton.addEventListener('click', () => {
    const billAmount = Number(billInput.value);
    const tipPercentage = Number(tipSelect.value);
    if (billInput.value.trim() === '' || billAmount <= 0) {
        displayArea.textContent = "Please enter a valid bill amount greater than zero.";
        displayArea.classList.add('error');
        return;
    }
    const tipAmount = billAmount * (tipPercentage / 100);
    const totalAmount = billAmount + tipAmount;
    displayArea.classList.remove('error');
    displayArea.innerHTML = `
        <strong>Bill Amount:</strong> + ${billAmount.toFixed(2)}<br>
        <strong>Tip Percentage:</strong> + {tipPercentage}%<br>
        <strong>Tip Amount:</strong> + ${tipAmount.toFixed(2)}<br>
        <strong>Total Amount:</strong> + ${totalAmount.toFixed(2)}<br>
    `;
      
});
