import { useState } from "react";
import Modal from "../components/Modal";
import Navbar from "../components/Navbar";

function Courses() {
  const [courses] = useState([
    { id: 1, name: "Web Development", closed: false },
    { id: 2, name: "Graphic Design", closed: true },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleApply = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <h2>Courses</h2>
        {courses.map(course => (
          <div key={course.id} className="card p-3 my-2 shadow-sm">
            <h4>{course.name}</h4>
            <button
              className={`btn ${course.closed ? "btn-secondary" : "btn-primary"}`}
              disabled={course.closed}
              onClick={() => handleApply(course)}
            >
              {course.closed ? "Closed" : "Apply"}
            </button>
          </div>
        ))}
        <Modal show={showModal} setShow={setShowModal} course={selectedCourse} />
      </div>
    </div>
  );
}

export default Courses;