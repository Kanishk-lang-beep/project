function calculateTip() {
    let bill = Number(document.getElementById("bill").value);
    let tip = Number(document.getElementById("tip").value);
    let people = Number(document.getElementById("people").value);

    let tipAmount = (bill * (tip / 100)) / people;
    let totalAmount = (bill / people) + tipAmount;

    document.getElementById("tipPerPerson").innerText = tipAmount.toFixed(2);
    document.getElementById("totalPerPerson").innerText = totalAmount.toFixed(2);
}
