import { useState, useEffect } from "react";
import { supabase } from "../services/supabase";
import Navbar from "../components/Navbar";

function StudentLeave({ studentId }) {
  const [leaves, setLeaves] = useState([]);
  const [form, setForm] = useState({ reason: "", startDate: "", endDate: "", attachment: null });

  const fetchLeaves = async () => {
    const { data, error } = await supabase.from("leaves").select("*").eq("studentId", studentId);
    if (error) alert(error.message);
    else setLeaves(data);
  };

  useEffect(() => { fetchLeaves(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let attachmentUrl = null;
    if (form.attachment) {
      const fileName = `${Date.now()}_${form.attachment.name}`;
      const { data, error } = await supabase.storage.from("leave-attachments").upload(fileName, form.attachment);
      if (error) return alert(error.message);
      attachmentUrl = supabase.storage.from("leave-attachments").getPublicUrl(fileName).data.publicUrl;
    }

    const { error } = await supabase.from("leaves").insert([{
      studentId,
      reason: form.reason,
      startDate: form.startDate,
      endDate: form.endDate,
      attachment: attachmentUrl,
      status: "Pending"
    }]);
    if (error) alert(error.message);
    else {
      alert("Leave submitted ✅");
      setForm({ reason: "", startDate: "", endDate: "", attachment: null });
      fetchLeaves();
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <h2>Leave Request</h2>
        <form onSubmit={handleSubmit}>
          <input className="form-control my-2" placeholder="Reason" value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })} />
          <input className="form-control my-2" type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
          <input className="form-control my-2" type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
          <input className="form-control my-2" type="file" onChange={e => setForm({ ...form, attachment: e.target.files[0] })} />
          <button className="btn btn-primary">Submit Leave</button>
        </form>

        <h3 className="mt-4">My Leaves</h3>
        <ul className="list-group">
          {leaves.map(l => (
            <li key={l.id} className="list-group-item">
              {l.reason} ({l.startDate} - {l.endDate}) - <b>{l.status}</b>
              {l.attachment && <a href={l.attachment} target="_blank" className="ms-2">View Attachment</a>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StudentLeave;