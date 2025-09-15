import React, { useState } from "react";

function SignUp({ onSignUp, goToSignIn }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    let newErrors = {};

    if (!fullName) {
      newErrors.fullName = "Full name is required.";
    }

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    } else if (!/[a-z]/.test(password)) {
      newErrors.password = "Password must have a lowercase letter.";
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = "Password must have a number.";
    }

    if (!confirm) {
      newErrors.confirm = "Please confirm your password.";
    } else if (password !== confirm) {
      newErrors.confirm = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSignUp({ fullName, email, password });
    }
  };

  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ color: "purple" }} >AuthApp</h1>
        <p>Secure authentication with React Context</p>
      </div>

      <div style={{ padding: 20, maxWidth: 300, margin: "auto", border: "1px solid gray", marginTop: "30px" }}>
        <div style={{ textAlign: "center" }}>
          <h2 style={{ color: "purple" }}>Create Account</h2>
          <p>Sign up to get started with your account</p>
        </div>
        <label htmlFor="">Full Name</label>
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          style={{ display: "block", marginBottom: 5, width: "100%" }}
        />
        {errors.fullName && <p style={{ color: "red", fontSize: "10 px" }}>{errors.fullName}</p>}

        <label htmlFor="">Email</label>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", marginBottom: 5, width: "100%" }}
        />
        {errors.email && <p style={{ color: "red", fontSize: "10 px" }}>{errors.email}</p>}

        <label htmlFor="">Password</label>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", marginBottom: 5, width: "100%" }}
        />
        {errors.password && <p style={{ color: "red", fontSize: "10 px" }}>{errors.password}</p>}

        <label htmlFor="">Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          style={{ display: "block", marginBottom: 5, width: "100%" }}
        />
        {errors.confirm && <p style={{ color: "red", fontSize: "10 px" }}>{errors.confirm}</p>}

        <button onClick={handleSubmit} style={{ width: "100%", padding: 8, backgroundColor: "purple" }}>
          Create Account
        </button>

        <p style={{ marginTop: 10 }}>
          Already have an account?{" "}
          <span style={{ color: "purple"}} onClick={goToSignIn}>
            Sign In
          </span>
        </p>
      </div>
    </>

  );
}

export default SignUp;
