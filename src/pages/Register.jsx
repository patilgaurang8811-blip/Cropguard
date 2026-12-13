import { useState } from "react";
import { API_BASE_URL } from "../config";
import "./Register.css";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleRegister() {

  if (!name || !email || !password || !confirmPassword) {

    alert("Please fill in all fields.");

    return;
  }

  if (password !== confirmPassword) {

    alert("Passwords do not match.");

    return;
  }

  try {

    const response = await fetch(`${API_BASE_URL}/register`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name: name,
        email: email,
        password: password
      })
    });

    const data = await response.json();

    if (data.success) {
  alert("Account created successfully! 🌱");

  // Send the user to Login
  window.location.href = "/login";
} else {

      alert(data.message);

    }

  } catch (error) {

    alert("Cannot connect to the backend. Please make sure Python is running.");

    console.log(error);

  }
}

  return (
    <div className="register-page">

      <div className="register-box">

        <div className="register-logo">
          🌿
        </div>

        <h1>Create Account</h1>

        <p>
          Join CropGuard and protect your crops smarter.
        </p>

        <label>Full Name</label>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label>Confirm Password</label>

        <input
          type="password"
          placeholder="Enter your password again"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button onClick={handleRegister}>
          Create Account
        </button>

        <div className="register-footer">
          Already have an account?
          <span onClick={() => window.location.href = "/login"}>
            {" "}Login
          </span>
        </div>

      </div>

    </div>
  );
}

export default Register;