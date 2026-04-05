import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loginAdmin, logoutAdmin, addAdmin, resetPassword } from "../store/adminSlice";
import Navbar from "../components/Navbar";

function Admin() {
  const admins = useSelector(state => state.admin.admins);
  const loggedInAdmin = useSelector(state => state.admin.loggedInAdmin);
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [newName, setNewName] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [resetUsername, setResetUsername] = useState("");
  const [resetPasswordInput, setResetPasswordInput] = useState("");

  const handleLogin = () => {
    const admin = admins.find(a => a.username === email && a.password === password);
    if (admin) dispatch(loginAdmin(admin));
    else alert("Invalid credentials");
  };

  const handleAddAdmin = () => {
    dispatch(addAdmin({ name: newName, username: newUsername, password: newPassword }));
    alert("Admin added ✅");
  };

  const handleResetPassword = () => {
    dispatch(resetPassword({ username: resetUsername, newPassword: resetPasswordInput }));
    alert("Password reset ✅");
  };

  const handleLogout = () => dispatch(logoutAdmin());

  if (!loggedInAdmin) {
    return (
      <div>
        <Navbar />
        <div className="container mt-5">
          <h2>Admin Login</h2>
          <input className="form-control my-2" placeholder="Email" onChange={e => setEmail(e.target.value)} />
          <input className="form-control my-2" placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
          <button className="btn btn-primary" onClick={handleLogin}>Login</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <h2>Admin Panel</h2>
        <button className="btn btn-secondary my-2" onClick={handleLogout}>Logout</button>

        <h3>Add New Admin</h3>
        <input className="form-control my-1" placeholder="Name" onChange={e => setNewName(e.target.value)} />
        <input className="form-control my-1" placeholder="Username" onChange={e => setNewUsername(e.target.value)} />
        <input className="form-control my-1" placeholder="Password" type="password" onChange={e => setNewPassword(e.target.value)} />
        <button className="btn btn-success my-2" onClick={handleAddAdmin}>Add Admin</button>

        <h3>Reset Password</h3>
        <input className="form-control my-1" placeholder="Username" onChange={e => setResetUsername(e.target.value)} />
        <input className="form-control my-1" placeholder="New Password" type="password" onChange={e => setResetPasswordInput(e.target.value)} />
        <button className="btn btn-warning my-2" onClick={handleResetPassword}>Reset Password</button>
      </div>
    </div>
  );
}

export default Admin;