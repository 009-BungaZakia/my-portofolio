import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="relative py-24 px-6 overflow-hidden"
      data-aos="fade-up"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute left-0 top-20
          w-80 h-80
          bg-cyan-500/10
          blur-3xl rounded-full"
        />

        <div
          className="absolute right-0 bottom-20
          w-80 h-80
          bg-blue-500/10
          blur-3xl rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Main Card */}
        <div
          className="
          bg-[#111827]/50
          backdrop-blur-lg
          border border-cyan-500/10
          rounded-3xl
          p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">
                Hi, I'm Bunga
              </h3>

              <p className="text-gray-300 leading-relaxed mb-5">
                Saya adalah lulusan SMK Letris Indonesia 2 jurusan Rekayasa
                Perangkat Lunak yang memiliki minat besar dalam
                pengembangan website modern dan desain UI/UX.
              </p>

              <p className="text-gray-300 leading-relaxed mb-5">
                Saat ini saya aktif mempelajari React.js, Tailwind CSS,
                MySQL, serta pengembangan aplikasi web
                yang responsif dan user-friendly.
              </p>

              <p className="text-gray-300 leading-relaxed">
                Saya juga memiliki pengalaman menggunakan Figma dan Canva
                untuk membuat desain antarmuka dan konten visual. Saya
                senang mempelajari teknologi baru dan mengembangkan
                kemampuan saya sebagai Web Developer.
              </p>
            </div>

            {/* Right Side */}
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-[#1f2937]/80 rounded-2xl p-6 border border-cyan-500/10">
                <h4 className="text-cyan-400 text-3xl font-bold">1+</h4>
                <p className="text-gray-300 mt-2">
                  Tahun Belajar Programming
                </p>
              </div>

              <div className="bg-[#1f2937]/80 rounded-2xl p-6 border border-cyan-500/10">
                <h4 className="text-cyan-400 text-3xl font-bold">1+</h4>
                <p className="text-gray-300 mt-2">
                  Project Website
                </p>
              </div>

              <div className="bg-[#1f2937]/80 rounded-2xl p-6 border border-cyan-500/10">
                <h4 className="text-cyan-400 text-3xl font-bold">2+</h4>
                <p className="text-gray-300 mt-2">
                  Sertifikasi
                </p>
              </div>

              <div className="bg-[#1f2937]/80 rounded-2xl p-6 border border-cyan-500/10">
                <h4 className="text-cyan-400 text-3xl font-bold">100%</h4>
                <p className="text-gray-300 mt-2">
                  Semangat Berkembang
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;