import { useDispatch, useSelector } from "react-redux";
import * as XLSX from "xlsx"; // ✅ Correct import
import { addStudents } from "../store/studentSlice";
import Navbar from "../components/Navbar";
import { useState } from "react";
function StudentManagement() {
  const dispatch = useDispatch();
  const students = useSelector(state => state.student.students);
  const [fileName, setFileName] = useState("");

  const handleFile = (e) => {
    const file = e.target.files[0];
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet);
      dispatch(addStudents(json)); // Add students to Redux
      alert(`${json.length} students added ✅`);
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <h2>Student Management (Admin)</h2>

        <input
          type="file"
          accept=".xlsx, .xls"
          className="form-control my-2"
          onChange={handleFile}
        />
        {fileName && <p>Uploaded: {fileName}</p>}

        <h4 className="mt-4">Students List</h4>
        <ul className="list-group">
          {students.map((s, idx) => (
            <li key={idx} className="list-group-item">
              {s.Name || s.name} - {s.CNIC || s.cnic || "No CNIC"}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StudentManagement;