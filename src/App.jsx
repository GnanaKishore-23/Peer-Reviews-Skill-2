import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";

import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";

import StudentPeerReview from "./pages/StudentPeerReview";
import StudentCollaboration from "./pages/StudentCollaboration";
import StudentFeedback from "./pages/StudentFeedback";

import TeacherAssignments from "./pages/TeacherAssignments";
import TeacherMonitor from "./pages/TeacherMonitor";

import Navbar from "./Components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboards */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />

        {/* Student Pages */}
        <Route path="/student/review" element={<StudentPeerReview />} />
        <Route path="/student/collaboration" element={<StudentCollaboration />} />
        <Route path="/student/feedback" element={<StudentFeedback />} />

        {/* Teacher Pages */}
        <Route path="/teacher/assignments" element={<TeacherAssignments />} />
        <Route path="/teacher/monitor" element={<TeacherMonitor />} />
      </Routes>
    </>
  );
}
