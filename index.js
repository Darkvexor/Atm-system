let balance = 1000; // initial balance
let history = [];
const correctPin = "1234"; // default PIN

function login() {
  const pin = document.getElementById("pin-input").value;
  const msg = document.getElementById("login-msg");

  if (pin === correctPin) {
    document.getElementById("login-section").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    updateBalance();
  } else {
    msg.textContent = "Invalid PIN!";
    msg.style.color = "red";
  }
}

function logout() {
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("login-section").classList.remove("hidden");
  document.getElementById("pin-input").value = "";
}

function updateBalance() {
  document.getElementById("balance").textContent = balance;
}

function showSection(sectionId) {
  document.querySelectorAll(".transaction").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(sectionId).classList.remove("hidden");
}

function withdraw() {
  const amount = parseFloat(document.getElementById("withdraw-amount").value);
  if (amount > 0 && amount <= balance) {
    balance -= amount;
    history.push(`Withdrew $${amount}`);
    updateBalance();
    alert(`You withdrew $${amount}`);
  } else {
    alert("Invalid or Insufficient Balance!");
  }
  document.getElementById("withdraw-amount").value = "";
}

function deposit() {
  const amount = parseFloat(document.getElementById("deposit-amount").value);
  if (amount > 0) {
    balance += amount;
    history.push(`Deposited $${amount}`);
    updateBalance();
    alert(`You deposited $${amount}`);
  } else {
    alert("Invalid amount!");
  }
  document.getElementById("deposit-amount").value = "";
}

function transfer() {
  const account = document.getElementById("transfer-to").value;
  const amount = parseFloat(document.getElementById("transfer-amount").value);

  if (account && amount > 0 && amount <= balance) {
    balance -= amount;
    history.push(`Transferred $${amount} to ${account}`);
    updateBalance();
    alert(`Transferred $${amount} to ${account}`);
  } else {
    alert("Invalid transfer details!");
  }

  document.getElementById("transfer-to").value = "";
  document.getElementById("transfer-amount").value = "";
}

function showHistory() {
  const list = document.getElementById("history-list");
  list.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

document.querySelector("button[onclick=\"showSection('history-section')\"]")
  .addEventListener("click", showHistory);
