function TopCompanies() {
  const companies = [
    { name: "Infosys", color: "bg-blue-600" },
    { name: "TCS", color: "bg-red-600" },
    { name: "Wipro", color: "bg-purple-600" },
    { name: "Accenture", color: "bg-indigo-600" },
    { name: "Capgemini", color: "bg-cyan-600" },
    { name: "Cognizant", color: "bg-green-600" },
    { name: "IBM", color: "bg-slate-700" },
    { name: "HCL", color: "bg-orange-600" }
  ];

  return (
    <section className="py-20 bg-gray-50">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Top Companies Hiring
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {companies.map((company, index) => (
            <div
              key={index}
              className={`${company.color} text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition duration-300`}
            >
              <h3 className="text-2xl font-bold text-center">
                {company.name}
              </h3>

              <p className="text-center mt-3">
                Hiring Freshers & Experienced
              </p>


            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default TopCompanies;