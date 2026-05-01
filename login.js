const defaultCredentials = {
  cashier: "cashier123",
  manager: "manager456",
};

function getStoredCredentials() {
  const saved = localStorage.getItem("restaurantCredentials");
  return saved ? JSON.parse(saved) : defaultCredentials;
}

function setSession(role) {
  localStorage.setItem("restaurantSessionRole", role);
}

const loginForm = document.getElementById("loginForm");
const roleSelect = document.getElementById("roleSelect");
const passwordInput = document.getElementById("passwordInput");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const credentials = getStoredCredentials();
  const role = roleSelect.value;
  const password = passwordInput.value.trim();

  if (credentials[role] !== password) {
    loginMessage.textContent = "Incorrect password for selected role.";
    return;
  }

  setSession(role);
  window.location.href = "dashboard.html";
});
