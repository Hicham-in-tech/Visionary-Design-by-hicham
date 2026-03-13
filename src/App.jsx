import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Design1 from './pages/Design1';
import Design2 from './pages/Design2';
import Design3 from './pages/Design3';
import Design4 from './pages/Design4';
import Design5 from './pages/Design5';
import Design6 from './pages/Design6';
import Design7 from './pages/Design7';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/design1" element={<Design1 />} />
        <Route path="/design2" element={<Design2 />} />
        <Route path="/design3" element={<Design3 />} />
        <Route path="/design4" element={<Design4 />} />
        <Route path="/design5" element={<Design5 />} />
        <Route path="/design6" element={<Design6 />} />
        <Route path="/design7" element={<Design7 />} />
      </Routes>
    </Router>
  );
}