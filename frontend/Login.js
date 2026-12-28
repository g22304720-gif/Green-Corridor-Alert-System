const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

// LOGIN TAB

loginTab.addEventListener("click", () => {
  loginForm.classList.remove("hidden");
  signupForm.classList.add("hidden");

  loginTab.classList.add("active");
  signupTab.classList.remove("active");
});

// SIGNUP TAB

signupTab.addEventListener("click", () => {
  signupForm.classList.remove("hidden");
  loginForm.classList.add("hidden");

  signupTab.classList.add("active");
  loginTab.classList.remove("active");
});

// BOTTOM LINKS

document.getElementById("openSignup").addEventListener("click", (e) => {
  e.preventDefault();
  signupTab.click();
});

document.getElementById("openLogin").addEventListener("click", (e) => {
  e.preventDefault();
  loginTab.click();
});

// SHOW / HIDE PASSWORD

document.getElementById("showPassword").addEventListener("click", function () {
  const password = document.getElementById("loginPassword");

  if (password.type === "password") {
    password.type = "text";
    this.innerText = "Hide";
  } else {
    password.type = "password";
    this.innerText = "Show";
  }
});

// LOGIN API

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const response = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      window.location.href = "dashboard.html";
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.log(error);
    alert("Server connection failed!");
  }
});

// SIGNUP API

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  try {
    const response = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (response.ok) {
      alert(data.message);
      signupForm.reset();
      loginTab.click();
    } else {
      alert(data.message);
    }

  } catch (error) {
    console.log(error);
    alert("Server connection failed!");
  }
});

// // GOOGLE BUTTON

// document.getElementById("googleBtn").addEventListener("click", () => {
//   alert("Google Authentication will be connected with Firebase.");
// });

// // PHONE BUTTON

// document.getElementById("phoneBtn").addEventListener("click", () => {
//   alert("Phone OTP Authentication will be connected with Firebase.");
// });

