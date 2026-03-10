import { useEffect, useState } from "react";

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
  <div>
    <h2 style={{ color: "#1b2a41" }}>User List</h2>

    {users.map((user) => (
      <div
        key={user.id}
        style={{
          background: "#ffffff",
          borderRadius: "10px",
          padding: "15px",
          margin: "12px auto",
          width: "320px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          color: "#1b2a41"
        }}
      >
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>
    ))}
  </div>
);
}

export default Users;