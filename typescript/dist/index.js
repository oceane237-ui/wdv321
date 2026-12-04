const billInput = document.getElementById('billAmount');
const tipSelect = document.getElementById('tipPercentage');
const calculateButton = document.getElementById('calculateButton');
const displayArea = document.getElementById('displayArea');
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
    // Validate the bill amount
    if (billInput.value.trim() === '' || !Number.isFinite(billAmount) || billAmount <= 0) {
        displayArea.textContent = 'Please enter a valid bill amount greater than zero.';
        displayArea.classList.add('error');
        return;
    }
    // Calculate the tip
    const tipAmount = billAmount * (tipPercentage / 100);
    // Calculate the total bill
    const totalAmount = billAmount + tipAmount;
    // Display the results
    displayArea.classList.remove('error');
    displayArea.innerHTML = `
        <strong>Bill Amount:</strong> $${billAmount.toFixed(2)}<br>
        <strong>Tip Percentage:</strong> ${tipPercentage}%<br>
        <strong>Tip Amount:</strong> $${tipAmount.toFixed(2)}<br>
        <strong>Total Amount:</strong> $${totalAmount.toFixed(2)}
    `;
});
export {};
//# sourceMappingURL=index.js.map