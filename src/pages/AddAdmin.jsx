import { useState } from "react";
import { supabase } from "../services/supabase";

function AddAdmin() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase.from("admins").insert([{
      name: form.name,
      email: form.email,
      password: form.password
    }]);
    if (error) alert(error.message);
    else alert("Admin added ✅");
  };

  return (
    <div className="container mt-4">
      <h3>Add New Admin</h3>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control my-2"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="form-control my-2"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="form-control my-2"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
        <button className="btn btn-primary">Add Admin</button>
      </form>
    </div>
  );
}

// ✅ Make sure this line exists
export default AddAdmin;