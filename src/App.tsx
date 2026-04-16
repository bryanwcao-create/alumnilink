import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Apply from './pages/Apply';
import Success from './pages/Success';
import Resources from './pages/Resources';
import Demands from './pages/Demands';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/success" element={<Success />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/demands" element={<Demands />} />
        <Route path="/about" element={<About />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>);

}