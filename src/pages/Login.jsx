
import { useState } from "react";
import { API_BASE_URL } from "../config";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Save logged-in user information
        localStorage.setItem(
          "cropguardUser",
          JSON.stringify({
            name: data.name,
            email: email.trim().toLowerCase(),
            phone: data.phone || ""
          })
        );

        alert("Login successful! 🌱");

        // Go to Dashboard
       window.location.href = "/";
      } else {
        alert(data.message || "Invalid email or password.");
      }
    } catch (error) {
      alert(
        "Cannot connect to the backend. Please make sure Python is running."
      );

      console.log(error);
    }
  }

  function goToRegister() {
    window.location.href = "/register";
  }

  return (
    <div className="login-page">
      <div className="login-box">

        <div className="login-logo">
          🌿
        </div>

        <h1>Welcome Back</h1>

        <p>Login to your CropGuard account</p>

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <div className="login-footer">
          Don't have an account?

          <span
            onClick={goToRegister}
            style={{ cursor: "pointer" }}
          >
            {" "}Sign Up
          </span>
        </div>

      </div>
    </div>
  );
}

export default Login;
