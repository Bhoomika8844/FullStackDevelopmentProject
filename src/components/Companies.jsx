function Companies() {
  const companies = [
    {
      name: "Infosys",
      location: "Bangalore",
      jobs: 25,
    },
    {
      name: "TCS",
      location: "Mumbai",
      jobs: 40,
    },
    {
      name: "Wipro",
      location: "Hyderabad",
      jobs: 18,
    },
    {
      name: "Accenture",
      location: "Pune",
      jobs: 30,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Top Companies
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {companies.map((company, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold mb-2">
              {company.name}
            </h2>

            <p className="text-gray-600">
              📍 {company.location}
            </p>

            <p className="mt-2">
              Open Jobs: {company.jobs}
            </p>

            
          </div>
        ))}

      </div>

    </div>
  );
}

export default Companies;