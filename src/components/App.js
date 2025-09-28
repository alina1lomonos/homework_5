import React from "react";
import "../styles/App.css";
import Logo from "./Logo";
import Buttons from "./Buttons";

function App() {
  return (
    <div className="App">
      <Logo />
      <div className="content">
        <h1 className="title">LIFE IS WASTED ON THE LIVING</h1>
        <p className="description">Sign in</p>
        <p className="description">with</p>
        <Buttons />
      </div>
    </div>
  );
}

export default App;
