import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import DashboardTasks from "./pages/DashbordTask";
import DashboardStatus from "./pages/Dashbordstatus";
import DashboardPriority from "./pages/Dashbordpriority";
import DashbordRole from "./pages/DashbordRole";
import DashbordUser from "./pages/Dashborduser";
import DashbordUserRole from "./pages/DashborduserRole";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <div className="container-fluid p-4">
          <Routes>
            <Route path="/tasks" element={<DashboardTasks />} />
            <Route path="/user" element={<DashbordUser />} />
            <Route path="/user-role" element={<DashbordUserRole />} />
            <Route path="/status" element={<DashboardStatus />} />
            <Route path="/role" element={<DashbordRole />} />
            <Route path="/priority" element={<DashboardPriority />} />
            {/* Default route */}
            <Route path="/" element={<Navigate to="/tasks" />} />
            <Route path="*" element={<Navigate to="/tasks" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
