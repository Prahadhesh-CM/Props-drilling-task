import React from "react";
import "./App.css";
import Parent from "./components/Parent";

function App() {
  const message = "Hello from App Component 👋";

  return (
    <div className="container">
      <h1>Props Drilling Example</h1>
      <Parent message={message} />
    </div>
  );
}

export default App;
