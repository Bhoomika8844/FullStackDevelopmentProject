import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Jobs() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/jobs")
      .then((response) => response.json())
      .then((data) => {
        setJobs(data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Available Jobs
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white shadow-lg p-6 rounded-xl"
          >
            <h2 className="text-xl font-bold">
              {job.title}
            </h2>

            <p>{job.company}</p>

            <p>{job.location}</p>

            <Link to="/job-details">
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
                View Job
              </button>
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Jobs;