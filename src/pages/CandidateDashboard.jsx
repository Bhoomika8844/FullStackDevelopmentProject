import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function CandidateDashboard() {

  const [applicationCount, setApplicationCount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:8080/api/applications")
      .then((response) => response.json())
      .then((data) => {
        setApplicationCount(data.length);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-2">
        Welcome 👋
      </h1>

      <p className="text-gray-600 mb-8">
        Find jobs that match your skills and track your applications.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-blue-100 p-6 rounded-xl">
          <h2 className="text-3xl font-bold">
            {applicationCount}
          </h2>
          <p>Applications</p>
        </div>

        <div className="bg-green-100 p-6 rounded-xl">
          <h2 className="text-3xl font-bold">0</h2>
          <p>Interviews</p>
        </div>

        <div className="bg-yellow-100 p-6 rounded-xl">
          <h2 className="text-3xl font-bold">100%</h2>
          <p>Profile Completion</p>
        </div>

      </div>

      <div className="flex gap-4 mb-10">

        <Link to="/jobs">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Browse Jobs
          </button>
        </Link>

        <Link to="/applications">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
            My Applications
          </button>
        </Link>

        <Link to="/profile">
          <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700">
            Edit Profile
          </button>
        </Link>

      </div>

    </div>
  );
}

export default CandidateDashboard;