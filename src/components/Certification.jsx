import React from "react";

const certifications = [
  {
    title: "Fundamental Course Software Engineering",
    issuer: "RevoU",
    year: "2025",
    description:
      "Mempelajari dasar-dasar Software Engineering, pengembangan web, dan workflow pengembangan aplikasi modern.",
  },
  {
    title: "Mini Class Excel",
    issuer: "Founder Youth Space",
    year: "2025",
    description:
      "Mempelajari penggunaan Microsoft Excel untuk pengolahan data, formula dasar, dan produktivitas kerja.",
  },
];

const Certification = () => {
  return (
    <section
      id="certification"
      className="relative py-24 px-6 overflow-hidden"
      data-aos="fade-up"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute left-10 top-20
          w-80 h-80
          bg-cyan-500/10
          rounded-full
          blur-3xl"
        />

        <div
          className="absolute right-10 bottom-20
          w-80 h-80
          bg-blue-500/10
          rounded-full
          blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-cyan-400">Certifications</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="
              bg-[#111827]/50
              backdrop-blur-lg
              border border-cyan-500/10
              rounded-3xl
              p-8
              hover:border-cyan-400/40
              hover:-translate-y-2
              transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-4">
                <span
                  className="
                  px-4 py-2
                  rounded-full
                  bg-cyan-500/20
                  text-cyan-400
                  text-sm
                  font-semibold"
                >
                  {cert.year}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {cert.title}
              </h3>

              <h4 className="text-cyan-400 font-medium mb-4">
                {cert.issuer}
              </h4>

              <p className="text-gray-300 leading-relaxed">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certification;