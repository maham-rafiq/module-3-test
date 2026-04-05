import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <Navbar />
      <div className="text-center mt-5">
        <h1 className="mb-4">SMIT Connect Portal</h1>
        <div className="d-flex justify-content-center my-4">
          <Link to="/login" className="btn btn-primary m-2">Student Login / Signup</Link>
          <Link to="/courses" className="btn btn-success m-2">New Courses</Link>
        </div>
        <h3 className="mb-3">SMIT Facebook Page</h3>
        <iframe
          src="https://www.facebook.com/plugins/page.php?href=https://www.facebook.com/saylaniwelfare"
          width="100%" height="400" style={{ border: "none", overflow: "hidden" }}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          title="Facebook Page"
        ></iframe>
      </div>
    </div>
  );
}

export default Home;