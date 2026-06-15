import { useState } from "react";

function ResumeAnalyzer() {
  const [skills, setSkills] = useState("");

  const [score, setScore] = useState(null);
  const [matchedSkills, setMatchedSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);

  const analyzeResume = () => {
    const resumeSkills = skills
      .toLowerCase()
      .split(",")
      .map((skill) => skill.trim());

    const jobSkills = [
      "java",
      "spring boot",
      "react",
      "postgresql"
    ];

    const matched = jobSkills.filter((skill) =>
      resumeSkills.includes(skill)
    );

    const missing = jobSkills.filter(
      (skill) => !resumeSkills.includes(skill)
    );

    const atsScore = Math.round(
      (matched.length / jobSkills.length) * 100
    );

    setScore(atsScore);
    setMatchedSkills(matched);
    setMissingSkills(missing);

    let jobs = [];

    if (
      resumeSkills.includes("java") ||
      resumeSkills.includes("spring boot")
    ) {
      jobs.push("Java Developer");
      jobs.push("Backend Developer");
    }

    if (
      resumeSkills.includes("react") ||
      resumeSkills.includes("javascript")
    ) {
      jobs.push("Frontend Developer");
      jobs.push("React Developer");
    }

    if (
      resumeSkills.includes("postgresql") ||
      resumeSkills.includes("mysql")
    ) {
      jobs.push("Database Developer");
    }

    setRecommendedJobs(jobs);
  };

  return (
    <div className="max-w-4xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-6 text-center">
        AI Resume Analyzer
      </h1>

      <textarea
        rows="6"
        placeholder="Enter your skills separated by commas (Example: Java, React, MySQL)"
        className="w-full border p-4 rounded-lg"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />

      <button
        onClick={analyzeResume}
        className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Analyze Resume
      </button>

      {score !== null && (
        <div className="mt-8 space-y-6">

          <div className="bg-blue-100 p-5 rounded-xl">
            <h2 className="text-2xl font-bold">
              ATS Score: {score}%
            </h2>

            <p className="mt-2">
              {score >= 80
                ? "Excellent Candidate"
                : score >= 60
                ? "Good Candidate"
                : "Needs Improvement"}
            </p>
          </div>

          <div className="bg-green-100 p-5 rounded-xl">
            <h2 className="text-xl font-bold mb-2">
              Matched Skills
            </h2>

            {matchedSkills.length > 0 ? (
              matchedSkills.map((skill, index) => (
                <p key={index}>✓ {skill}</p>
              ))
            ) : (
              <p>No matching skills found.</p>
            )}
          </div>

          <div className="bg-red-100 p-5 rounded-xl">
            <h2 className="text-xl font-bold mb-2">
              Missing Skills
            </h2>

            {missingSkills.map((skill, index) => (
              <p key={index}>✗ {skill}</p>
            ))}
          </div>

          <div className="bg-yellow-100 p-5 rounded-xl">
            <h2 className="text-xl font-bold mb-2">
              Recommendation
            </h2>

            <p>
              Learn {missingSkills.join(", ")} to improve your profile.
            </p>
          </div>

          <div className="bg-purple-100 p-5 rounded-xl">
            <h2 className="text-xl font-bold mb-2">
              Recommended Jobs
            </h2>

            {recommendedJobs.length > 0 ? (
              recommendedJobs.map((job, index) => (
                <p key={index}>• {job}</p>
              ))
            ) : (
              <p>No recommendations available.</p>
            )}
          </div>

        </div>
      )}

    </div>
  );
}

export default ResumeAnalyzer;