import { useState } from "react";
import { loginUser, signUpUser } from "../services/auth";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (isSignup) {
      const { error } = await signUpUser(email, password);
      if (error) alert(error.message);
      else {
        alert("Signup Successful ✅");
        navigate("/courses");
      }
    } else {
      const { error } = await loginUser(email, password);
      if (error) alert(error.message);
      else {
        alert("Login Successful ✅");
        navigate("/courses");
      }
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <h2>{isSignup ? "Signup" : "Login"}</h2>
        <input className="form-control my-2" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input className="form-control my-2" type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button className="btn btn-primary" onClick={handleSubmit}>{isSignup ? "Signup" : "Login"}</button>
        <p className="mt-3">
          {isSignup ? "Already have an account?" : "Don't have an account?"}
          <button className="btn btn-link" onClick={() => setIsSignup(!isSignup)}>{isSignup ? "Login" : "Signup"}</button>
        </p>
      </div>
    </div>
  );
}

export default Login;