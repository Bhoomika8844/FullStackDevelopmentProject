function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-indigo-100 py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Search Your Dream Job
        </h1>

        <p className="text-xl text-gray-600 mb-10">
          Discover thousands of jobs from top companies
        </p>

        <div className="flex justify-center gap-8 flex-wrap">

          <div className="bg-white p-5 rounded-xl shadow-md w-48">
            <h2 className="text-3xl font-bold text-blue-600">
              500+
            </h2>
            <p>Companies</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-md w-48">
            <h2 className="text-3xl font-bold text-green-600">
              1000+
            </h2>
            <p>Jobs Posted</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-md w-48">
            <h2 className="text-3xl font-bold text-purple-600">
              2000+
            </h2>
            <p>Candidates</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;