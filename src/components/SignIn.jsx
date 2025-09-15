import React, { useState } from "react";

function SignIn({ onSignIn, goToSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    let newErrors = {};

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSignIn(email, password);
    }
  };

  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ color: "purple" }} >AuthApp</h1>
        <p>Secure authentication with React Context</p>
      </div>
      <div
        style={{
          padding: 20,
          maxWidth: 300,
          margin: "auto",
          border: "1px solid gray",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h2 style={{ color: "purple" }}>Welcome Back</h2>
          <p>Sign in to your account to continue</p>
        </div>

        <label htmlFor="">Email</label>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", marginBottom: 5, width: "100%" }}
        />
        {errors.email && (
          <p style={{ color: "red", fontSize: "10 px", marginBottom: 10 }}>
            {errors.email}
          </p>
        )}


        <label htmlFor="">Password</label>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", marginBottom: 5, width: "100%" }}
        />
        {errors.password && (
          <p style={{ color: "red", fontSize: "10 px", marginBottom: 10 }}>
            {errors.password}
          </p>
        )}

        <button onClick={handleSubmit} style={{ width: "100%", padding: 8, backgroundColor: "purple" }}>
          Sign In
        </button>

        <p style={{ marginTop: 10 }}>
          Don’t have an account?{" "}
          <span
            style={{ color: "purple"}}
            onClick={goToSignUp}
          >
            Sign Up
          </span>
        </p>
      </div>
    </>
  );
}

export default SignIn;
