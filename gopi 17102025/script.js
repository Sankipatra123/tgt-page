function showLoginForm() {
  document.getElementById("loginForm").style.display = "block";
}

function hideLoginForm() {
  document.getElementById("loginForm").style.display = "none";
}

function submitLogin() {
  const userType = document.getElementById("userType").value;
  alert("Logging in as " + userType);
  // You can add actual login logic here later
}
 