import { useState, useEffect } from "react";
import { supabase } from "../services/supabase";
import Navbar from "../components/Navbar";

function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentCourse, setCurrentCourse] = useState({ name: "", closed: false });

  const fetchCourses = async () => {
    const { data, error } = await supabase.from("courses").select("*");
    if (error) alert(error.message);
    else setCourses(data);
  };

  useEffect(() => { fetchCourses(); }, []);

  const handleAdd = () => {
    setCurrentCourse({ name: "", closed: false });
    setShowModal(true);
  };

  const handleEdit = (course) => {
    setCurrentCourse(course);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (currentCourse.id) {
      // edit
      const { error } = await supabase.from("courses").update({
        name: currentCourse.name,
        closed: currentCourse.closed,
      }).eq("id", currentCourse.id);
      if (error) alert(error.message);
    } else {
      // add
      const { error } = await supabase.from("courses").insert([{
        name: currentCourse.name,
        closed: currentCourse.closed
      }]);
      if (error) alert(error.message);
    }
    setShowModal(false);
    fetchCourses();
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <h2>Course Management</h2>
        <button className="btn btn-success my-2" onClick={handleAdd}>Add Course</button>
        <ul className="list-group">
          {courses.map(course => (
            <li key={course.id} className="list-group-item d-flex justify-content-between align-items-center">
              {course.name} - {course.closed ? "Closed" : "Open"}
              <button className="btn btn-warning btn-sm" onClick={() => handleEdit(course)}>Edit</button>
            </li>
          ))}
        </ul>
      </div>

      {showModal && (
        <div className="modal d-block" style={{ background: "#00000088" }}>
          <div className="modal-dialog">
            <div className="modal-content p-4">
              <h4>{currentCourse.id ? "Edit Course" : "Add Course"}</h4>
              <input className="form-control my-2" placeholder="Course Name"
                value={currentCourse.name}
                onChange={e => setCurrentCourse({ ...currentCourse, name: e.target.value })} />
              <select className="form-control my-2" 
                value={currentCourse.closed} 
                onChange={e => setCurrentCourse({ ...currentCourse, closed: e.target.value === "true" })}>
                <option value={false}>Open</option>
                <option value={true}>Closed</option>
              </select>
              <button className="btn btn-primary me-2" onClick={handleSave}>Save</button>
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCourses;