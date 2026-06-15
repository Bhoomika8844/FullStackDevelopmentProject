import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-blue-600">
          TalentBridge - Find Your Dream Job!!
        </h1>

        <div className="flex gap-8 text-gray-700 font-medium">
          <Link to="/">Home</Link>
          <Link to="/companies">Companies</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
          <Link to="/resume-analyzer">
           Resume Analyzer
           </Link>
          <Link to="/jobs">Jobs</Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;