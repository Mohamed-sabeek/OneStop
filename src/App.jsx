import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import SidebarLayout from './components/SidebarLayout';
import Dashboard from './pages/Dashboard';
import CareerReport from './pages/CareerReport';
import SkillsGap from './pages/SkillsGap';
import Courses from './pages/Courses';
import Roadmap from './pages/Roadmap';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <UserProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/onboarding" element={<Onboarding />} />

          {/* Protected Dashboard Routes with Sidebar Layout */}
          <Route element={<SidebarLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/career-report" element={<CareerReport />} />
            <Route path="/skills-gap" element={<SkillsGap />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </UserProvider>
    </Router>
  );
}

export default App;
