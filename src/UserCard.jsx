import React from "react";

const UserCard = ({ user }) => {
  const { name, bio, role = "Member" } = user;

  return (
    <div style={{
      border: "1px solid #e3aeae",
      padding: "15px",
      margin: "10px",
      borderRadius: "10px",
      width: "250px"
    }}>
      <h2>{name}</h2>
      <p>{bio}</p>
      <p>Role: {role}</p>
    </div>
  );
};

export default UserCard;