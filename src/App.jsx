import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import StudentManagement from "./pages/StudentManagement"; // ✅ Import
import AdminCourses from "./pages/AdminCourses";
import StudentLeave from "./pages/StudentLeave";
import AdminLeaves from "./pages/AdminLeaves";
import AddAdmin from "./pages/AddAdmin"; // ✅ import
import AdminLogin from "./pages/AdminLogin";

<Routes>
  <Route path="/admin/add" element={<AddAdmin />} />
</Routes>

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/students" element={<StudentManagement />} />
        <Route path="/admin/courses" element={<AdminCourses />} />
        <Route path="/students/leaves" element={<StudentLeave studentId={1} />} />
        <Route path="/admin/leaves" element={<AdminLeaves />} />
          <Route path="/admin/add" element={<AddAdmin />} />
<Route path="/admin/login" element={<AdminLogin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;