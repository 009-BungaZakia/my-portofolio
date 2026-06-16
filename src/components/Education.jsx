import React from "react";

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-24 px-6 overflow-hidden"
      data-aos="fade-up"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute left-20 top-20
          w-72 h-72
          bg-cyan-500/10
          blur-3xl rounded-full"
        />

        <div
          className="absolute right-20 bottom-20
          w-72 h-72
          bg-blue-500/10
          blur-3xl rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-cyan-400">Education</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div
            className="
            bg-[#111827]/50
            backdrop-blur-lg
            border border-cyan-500/10
            rounded-3xl
            p-8 md:p-10"
          >
            <div className="flex flex-col md:flex-row gap-8">
              {/* Year */}
              <div className="md:w-1/4">
                <span
                  className="
                  inline-block
                  px-4 py-2
                  rounded-full
                  bg-cyan-500/20
                  text-cyan-400
                  font-semibold"
                >
                  2023 - 2026
                </span>
              </div>

              {/* Content */}
              <div className="md:w-3/4">
                <h3 className="text-3xl font-bold text-white mb-3">
                  SMK Letris Indonesia 2
                </h3>

                <h4 className="text-cyan-400 text-lg font-semibold mb-4">
                  Rekayasa Perangkat Lunak (RPL)
                </h4>

                <p className="text-gray-300 leading-relaxed mb-6">
                  Mempelajari pengembangan website, desain UI/UX,
                  pemrograman dasar, pengelolaan database, dan
                  pengembangan aplikasi berbasis web.
                </p>

                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 rounded-full bg-[#1f2937] text-gray-300">
                    React.js
                  </span>

                  <span className="px-4 py-2 rounded-full bg-[#1f2937] text-gray-300">
                    Tailwind CSS
                  </span>

                  <span className="px-4 py-2 rounded-full bg-[#1f2937] text-gray-300">
                    Laravel
                  </span>

                  <span className="px-4 py-2 rounded-full bg-[#1f2937] text-gray-300">
                    UI/UX Design
                  </span>

                  <span className="px-4 py-2 rounded-full bg-[#1f2937] text-gray-300">
                    Database
                  </span>
                </div>
              </div>
            </div>
          </div>
 <br />
           <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-cyan-400">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

          {/* Internship */}
          <div
            className="
            mt-8
            bg-[#111827]/50
            backdrop-blur-lg
            border border-cyan-500/10
            rounded-3xl
            p-8 md:p-10"
          >
            
            <div className="flex flex-col md:flex-row gap-12">
              <div className="md:w-1/4">
                <span
                  className="
                  inline-block
                  px-4 py-2
                  rounded-full
                  bg-cyan-500/20
                  text-cyan-400
                  font-semibold"
                >
                  Jun 2025 - Sep 2025
                </span>
              </div>

              <div className="md:w-3/4">
                <h3 className="text-3xl font-bold text-white mb-3">
                  Internship Experience
                </h3>

                <h4 className="text-cyan-400 text-lg font-semibold mb-4">
                  PT Aksesindo Semesta Nusantara
                </h4>

                <p className="text-gray-300 leading-relaxed">
                  Membantu pembuatan desain UI/UX menggunakan Figma,
                  desain visual menggunakan Canva, pengelolaan data
                  menggunakan Microsoft Excel, serta mendukung berbagai
                  aktivitas administrasi dan proyek perusahaan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;