import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./components/ToastProvider";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateEvent from "./pages/CreateEvent";
import EditEvent from "./pages/EditEvent";
import ParticipantsPage from "./pages/ParticipantsPage";
import AddParticipantPage from "./pages/AddParticipantPage";
import Postimi from "./pages/Postimi";
import Settings from "./pages/Settings";

function App() {
  return (
    <ToastProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/edit-event/:id" element={<EditEvent />} />
          <Route path="/participants/:eventId" element={<ParticipantsPage />} />
          <Route path="/participants/add/:eventId" element={<AddParticipantPage />} />
          <Route path="/postimi" element={<Postimi />} />
        </Routes>
      </Router>
    </ToastProvider>
  );
}

export default App;