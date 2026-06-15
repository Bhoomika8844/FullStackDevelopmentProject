import { useNavigate } from "react-router-dom";

function JobDetails() {
  const navigate = useNavigate();

  const applyJob = async () => {
    const application = {
      fullName: "Sneha",
      email: "sneha@gmail.com",
      jobTitle: "Frontend Developer",
      company: "Infosys",
      status: "Applied",
    };

    try {
      const response = await fetch(
        "http://localhost:8080/api/applications",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(application),
        }
      );

      if (response.ok) {
        alert("Application Submitted Successfully!");
        navigate("/applications");
      } else {
        alert("Failed to Apply!");
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-4xl font-bold mb-2">
          Frontend Developer
        </h1>

        <p className="text-lg text-gray-600 mb-6">
          Infosys • Bangalore • Full Time
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold">Salary</h3>
            <p>₹6 LPA</p>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold">Experience</h3>
            <p>0 - 2 Years</p>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold">Job Type</h3>
            <p>Full Time</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-3">
          Required Skills
        </h2>

        <div className="flex flex-wrap gap-3 mb-8">
          <span className="bg-blue-100 px-4 py-2 rounded-full">
            React
          </span>

          <span className="bg-blue-100 px-4 py-2 rounded-full">
            JavaScript
          </span>

          <span className="bg-blue-100 px-4 py-2 rounded-full">
            Tailwind CSS
          </span>

          <span className="bg-blue-100 px-4 py-2 rounded-full">
            Git
          </span>
        </div>

        <h2 className="text-2xl font-bold mb-3">
          Job Description
        </h2>

        <p className="text-gray-700 leading-7 mb-8">
          We are looking for a passionate Frontend Developer
          who has strong knowledge of React, JavaScript,
          Tailwind CSS and modern web development practices.
          You will work with cross-functional teams to build
          scalable and user-friendly applications.
        </p>

        <button
          onClick={applyJob}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default JobDetails;