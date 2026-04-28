import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Handicraft from "./pages/Handicraft";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Handicraft />} />
        <Route path="/RequestForDemo" element={<div style={{padding: '2rem', textAlign: 'center'}}><h1>Request For Demo Page (To be created)</h1></div>} />
        <Route path="/ContactUs" element={<div style={{padding: '2rem', textAlign: 'center'}}><h1>Contact Us Page (To be created)</h1></div>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
