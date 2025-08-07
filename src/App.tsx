import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import MyCharacters from './pages/MyCharacters';
import RPGSystems from './pages/RPGSystems';
import T20CharacterCreation from './pages/T20CharacterCreation';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Default route redirects to Login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* My Characters Page */}
        <Route path="/characters" element={<MyCharacters />} />

        {/* RPG Systems Page */}
        <Route path="/systems" element={<RPGSystems />} />

        {/*T20 Character Creation Page */}
        <Route path="/createt20" element={<T20CharacterCreation />} />

        {/* Fallback route for 404 */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </Router>
  );
};

export default App;