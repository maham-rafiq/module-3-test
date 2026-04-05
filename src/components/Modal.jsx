import { useState } from "react";
import { supabase } from "../services/supabase";

function Modal({ show, setShow, course }) {
  const [name, setName] = useState("");
  const [cnic, setCnic] = useState("");

  if (!show) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from("applications").insert([
      { name, cnic, course: course.name, status: "Pending" }
    ]);

    if (error) alert(error.message);
    else {
      alert("Application Submitted ✅");
      setShow(false);
    }
  };

  return (
    <div className="modal d-block" style={{ background: "#00000088" }}>
      <div className="modal-dialog">
        <div className="modal-content p-4 rounded-3 shadow">
          <h4 className="text-center mb-3">Apply for {course?.name}</h4>
          <form onSubmit={handleSubmit}>
            <input className="form-control my-2" placeholder="Name" onChange={e => setName(e.target.value)} />
            <input className="form-control my-2" placeholder="CNIC" onChange={e => setCnic(e.target.value)} />
            <button className="btn btn-success w-100 mb-2">Submit</button>
            <button type="button" className="btn btn-danger w-100" onClick={() => setShow(false)}>Close</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Modal;