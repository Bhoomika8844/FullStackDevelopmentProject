function Applications() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        My Applications
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-6 mb-4">
        <h2 className="text-2xl font-bold">
          Frontend Developer
        </h2>
        <p>Infosys</p>
        <p className="mt-2 text-green-600 font-semibold">
          Applied
        </p>
      </div>

      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold">
          Java Developer
        </h2>
        <p>TCS</p>
        <p className="mt-2 text-blue-600 font-semibold">
          Interview Scheduled
        </p>
      </div>
    </div>
  );
}

export default Applications;