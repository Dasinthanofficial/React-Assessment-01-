import React, { useState } from "react";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import Dashboard from "./components/Dashboard";

function App() {
  const [page, setPage] = useState("signin");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser")) || null
  );


  const handleSignUp = (newUser) => {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created! Please sign in.");
    setPage("signin");
  };

 
  const handleSignIn = (email, password) => {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
      setUser(foundUser);
      setPage("dashboard");
    } else {
      alert("Wrong email or password!");
    }
  };

  
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setPage("signin");
  };

  
  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  } else if (page === "signup") {
    return <SignUp onSignUp={handleSignUp} goToSignIn={() => setPage("signin")} />;
  } else {
    return <SignIn onSignIn={handleSignIn} goToSignUp={() => setPage("signup")} />;
  }
}

export default App;
