import { useState } from "react";
import { API_BASE_URL } from "../config";
import "./Register.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\d{10}$/;

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleRegister(e) {
    if (e) e.preventDefault();
    setErrorMsg("");

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.replace(/\D/g, "");

    if (!cleanName || !cleanEmail || !cleanPhone || !password || !confirmPassword) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setErrorMsg("Please enter a valid email address (e.g., farmer@example.com).");
      return;
    }

    if (!PHONE_REGEX.test(cleanPhone)) {
      setErrorMsg("Please enter a valid 10-digit phone number (numbers only).");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          password: password
        })
      });

      const data = await response.json();

      if (data.success) {
        alert("Account created successfully! 🌱 Notifications will be linked to your email & phone.");
        window.location.href = "/login";
      } else {
        setErrorMsg(data.message || "Registration failed.");
      }
    } catch (error) {
      setErrorMsg("Cannot connect to the backend server. Please try again.");
      console.log(error);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="register-page">
      <form className="register-box" onSubmit={handleRegister} noValidate>
        <div className="register-logo">🌿</div>

        <h1>Create Account</h1>
        <p>Join CropGuard to get AI diagnosis & live climate alerts on your email and phone.</p>

        {errorMsg && (
          <div className="register-error" role="alert">
            ⚠️ {errorMsg}
          </div>
        )}

        <label htmlFor="reg-name">Full Name</label>
        <input
          id="reg-name"
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="reg-email">Email Address</label>
        <input
          id="reg-email"
          type="email"
          placeholder="e.g. farmer@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="reg-phone">Phone Number (10 digits for alerts)</label>
        <input
          id="reg-phone"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="Enter 10-digit mobile number"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
        />

        <label htmlFor="reg-password">Password</label>
        <input
          id="reg-password"
          type="password"
          placeholder="Create a password (min 6 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label htmlFor="reg-confirm">Confirm Password</label>
        <input
          id="reg-confirm"
          type="password"
          placeholder="Enter your password again"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Creating Account..." : "Create Account"}
        </button>

        <div className="register-footer">
          Already have an account?
          <span onClick={() => (window.location.href = "/login")}> Login</span>
        </div>
      </form>
    </div>
  );
}

export default Register;
