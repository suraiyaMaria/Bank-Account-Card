let balance = 5000;

function depositmoney() {
    let amount = Number(document.getElementById("depositamount").value);

    if (amount > 0) {
        balance += amount;
        document.getElementById("balance").innerText = balance;
        document.getElementById("depositamount").value = "";
    } else {
        alert("Please enter a valid amount!");
    }
}

function withdrawmoney() {
    let amount = Number(document.getElementById("withdrawamount").value);

    if (amount > 0) {
        if (amount <= balance) {
            balance -= amount;
            document.getElementById("balance").innerText = balance;
            document.getElementById("withdrawamount").value = "";
        } else {
            alert("Insufficient balance!");
        }
    } else {
        alert("Please enter a valid amount!");
    }
}