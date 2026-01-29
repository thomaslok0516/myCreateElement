import React from "react";
import Playground from "./components/Playground";
import "./index.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="text-center">JSX to Virtual DOM Visualizer</h1>
        <p className="text-center">Understand how JSX is transformed into JavaScript Objects (React Elements)</p>
      </header>
      <main className="app-main">
        <Playground />
      </main>
    </div>
  );
}

export default App;
