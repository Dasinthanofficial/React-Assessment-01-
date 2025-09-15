import React from "react";

function Dashboard({ user, onLogout }) {
  return (
    <div style={{ padding: 20, maxWidth: 300, margin: "auto", border: "1px solid gray", textAlign: "center" }}>
      <h2>Welcome {user.fullName} 🎉</h2>
      <p>{user.email}</p>
      <p>Active</p>
      <button onClick={onLogout} style={{ marginTop: 10, padding: 8, width: "100%",backgroundColor:"red" }}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;