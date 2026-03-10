import Users from "./components/Users";

function App() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "20px",
        minHeight: "100vh",
        background: "linear-gradient(135deg,#74ebd5,#ACB6E5)"
      }}
    >
      <h1 style={{ color: "#1b2a41", fontWeight: "bold" }}>
        Fetch Users from API
      </h1>

      <Users />
    </div>
  );
}

export default App;