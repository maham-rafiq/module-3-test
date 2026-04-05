import { useState, useEffect } from "react";
import { supabase } from "../services/supabase";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ First-time default admin create
  useEffect(() => {
    const createDefaultAdmin = async () => {
      const { data } = await supabase
        .from("admins")
        .select("*")
        .eq("email", "admin@smit.com");

      if (data.length === 0) {
        await supabase.from("admins").insert([
          {
            name: "Default Admin",
            email: "admin@smit.com",
            password: "12345678",
          },
        ]);
        console.log("Default admin created ✅");
      }
    };
    createDefaultAdmin();
  }, []);

  // ✅ Login Handler
  const handleLogin = async (e) => {
    e.preventDefault();

    const userEmail = email.trim();
    const userPassword = password.trim();

    const { data, error } = await supabase
      .from("admins")
      .select("*")
      .eq("email", userEmail)
      .eq("password", userPassword);

    if (error) {
      console.error(error);
      alert("Error: " + error.message);
      return;
    }

    if (data.length === 0) {
      alert("Invalid credentials");
      return;
    }

    // Success
    alert("Login successful ✅");
    navigate("/admin/dashboard"); // replace with your admin dashboard route
  };

  return (
    <div className="container mt-5">
      <h2>Admin Login</h2>
      <form onSubmit={handleLogin} className="mt-3">
        <input
          type="email"
          placeholder="Email"
          className="form-control my-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="form-control my-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary mt-2">
          Login
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;