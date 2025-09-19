"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-950 text-white font-sans">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-6xl font-extrabold">Sheeza University</h1>
        <p className="mt-4 text-xl text-gray-300">
          Excellence in Education, Innovation, and Research ✨
        </p>
        <button className="mt-6 px-6 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition">
          Apply Now
        </button>
      </section>

      {/* About Section */}
      <section className="max-w-5xl mx-auto py-16 px-6 text-center">
        <h2 className="text-4xl font-bold text-yellow-400">About Us</h2>
        <p className="mt-4 text-lg text-gray-200 leading-relaxed">
          Sheeza University is a leading institution dedicated to academic
          excellence and professional growth. With world-class faculty, modern
          facilities, and a global vision, we prepare students for success in a
          rapidly evolving world.
        </p>
      </section>

      {/* Courses Section */}
      <section className="bg-gray-900 py-16">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-10">
          Our Programs
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          <div className="bg-white/10 p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold">Computer Science</h3>
            <p className="mt-3 text-gray-300">
              Learn AI, Web Development, and Data Science with hands-on
              experience.
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold">Business Management</h3>
            <p className="mt-3 text-gray-300">
              Build leadership skills and explore real-world corporate
              strategies.
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold">Engineering</h3>
            <p className="mt-3 text-gray-300">
              Hands-on projects in Electrical, Civil, and Mechanical Engineering
              fields.
            </p>
          </div>
        </div>
      </section>

      {/* Campus Life */}
      <section className="py-16 px-6 text-center max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-yellow-400">Campus Life</h2>
        <p className="mt-4 text-lg text-gray-200 leading-relaxed">
          Our campus offers modern libraries, research labs, sports complexes,
          and cultural activities to ensure a balanced student experience. At
          Sheeza University, you don’t just study — you grow, innovate, and
          thrive.
        </p>
      </section>

      {/* Admission Section */}
      <section className="bg-gray-900 py-16 text-center">
        <h2 className="text-4xl font-bold text-yellow-400">Admissions Open</h2>
        <p className="mt-4 text-lg text-gray-300">
          Join thousands of students shaping the future. Apply today and begin
          your journey with Sheeza University.
        </p>
        <button className="mt-6 px-6 py-3 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition">
          Start Application
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-700">
        <p className="text-gray-400">
          © 2025 Sheeza University | Created by{" "}
          <span className="text-yellow-400 font-semibold">Sheeza Fatima</span>
        </p>
      </footer>
    </div>
  );
}