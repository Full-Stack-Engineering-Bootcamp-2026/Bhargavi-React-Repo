//import React, { useDebugValue } from "react";
import UserCard from "./UserCard";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h1>User Cards</h1>

      <UserCard
        //  name="Bhargavi" 
        //  bio="Frontend Developer" 
        //  role="Admin" 
        user={{ name: "Bhargavi", bio: "Frontend Dev", role: "Admin" }}
      />

      <UserCard
        user={{ name: "Damini", bio: "Product Manager" }}
      />

      <UserCard
        user={{ name: "Aryan", bio: "Full Stack Developer", role: "User" }}
      />

    </div>
  );
}


export default App;