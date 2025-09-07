// Save signup data to localStorage
document.addEventListener("DOMContentLoaded", () => {
    const signupForm = document.getElementById("signupForm");
    const loginForm = document.getElementById("loginForm");
    const welcomeMsg = document.getElementById("welcome-msg");
  
    if (signupForm) {
      signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("signupName").value;
        const email = document.getElementById("signupEmail").value;
        const password = document.getElementById("signupPassword").value;
  
        localStorage.setItem("user", JSON.stringify({ name, email, password }));
        alert("Signup successful! You can now log in.");
        window.location.href = "login.html";
      });
    }
  
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;
        const storedUser = JSON.parse(localStorage.getItem("user"));
  
        if (storedUser && storedUser.email === email && storedUser.password === password) {
          alert("Login successful!");
          localStorage.setItem("loggedInUser", storedUser.name);
          window.location.href = "index.html";
        } else {
          alert("Invalid credentials!");
        }
      });
    }
  
    if (welcomeMsg) {
      const loggedInUser = localStorage.getItem("loggedInUser");
      if (loggedInUser) {
        welcomeMsg.innerText = `Welcome, ${loggedInUser}!`;
      }
    }
  });
  