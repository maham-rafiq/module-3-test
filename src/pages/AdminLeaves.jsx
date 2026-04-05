import { useState, useEffect } from "react";
import { supabase } from "../services/supabase";
import Navbar from "../components/Navbar";

function AdminLeaves() {
  const [leaves, setLeaves] = useState([]);
  const [selectedLeave, setSelectedLeave] = useState(null);

  const fetchLeaves = async () => {
    const { data, error } = await supabase.from("leaves").select("*");
    if (error) alert(error.message);
    else setLeaves(data);
  };

  useEffect(() => { fetchLeaves(); }, []);

  const handleUpdateStatus = async (id, status) => {
    const { error } = await supabase.from("leaves").update({ status }).eq("id", id);
    if (error) alert(error.message);
    else fetchLeaves();
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <h2>All Leave Requests</h2>
        <ul className="list-group">
          {leaves.map(l => (
            <li key={l.id} className="list-group-item d-flex justify-content-between align-items-center">
              {l.reason} ({l.startDate} - {l.endDate}) - <b>{l.status}</b>
              <div>
                {l.attachment && <a href={l.attachment} target="_blank" className="btn btn-sm btn-info me-2">Attachment</a>}
                <button className="btn btn-sm btn-success me-1" onClick={() => handleUpdateStatus(l.id, "Approved")}>Approve</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleUpdateStatus(l.id, "Rejected")}>Reject</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AdminLeaves;