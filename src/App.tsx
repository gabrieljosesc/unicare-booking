import React from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import unicareLogo from "./assets/images/unicare_logo.svg";
import "./App.css";
import Feature from "./components/Feature/Feature";
import Join from "./components/Join/Join";
import Footer from "./components/Footer/Footer";
import FloatingAssistant from "./components/FloatingAssistant/FloatingAssistant";

const App: React.FC = () => {
  return (
    <div className="App">
      <Header logoUrl={unicareLogo} />

      <Hero />
      <Feature />
      <Join />
      <Footer />

      <FloatingAssistant />
    </div>
  );
};

export default App;
