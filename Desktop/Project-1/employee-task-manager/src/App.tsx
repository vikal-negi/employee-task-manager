import Header from "./components/layout/Header";

function App() {
  return (
    <div>
      <Header />
      <main style={{ padding: "2rem" }}>
        <h2>Dashboard</h2>
        <p>Welcome to Employee Task Manager</p>
      </main>
    </div>
  );
}

export default App;