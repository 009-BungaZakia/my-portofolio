import React from "react";
import bunga from "../assets/bunga.jpeg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      data-aos="fade-up"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div
          className="
          absolute top-20 -left-20
          w-[400px] h-[400px]
          bg-cyan-500/20
          rounded-full
          blur-[120px]"
        />

        <div
          className="
          absolute bottom-10 right-0
          w-[350px] h-[350px]
          bg-blue-500/20
          rounded-full
          blur-[120px]"
        />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>

            <div
              className="
              inline-flex
              items-center
              gap-2
              px-4 py-2
              rounded-full
              border border-cyan-500/20
              bg-cyan-500/10
              text-cyan-400
              text-sm
              mb-6"
            >
              ● Available for Internship
            </div>

            <p className="text-cyan-400 font-medium mb-3">
              Hello, I'm
            </p>

            <h1
              className="
              text-5xl
              md:text-7xl
              font-black
              text-white
              leading-tight"
            >
              Bunga Zaskia
              <br />
              <span className="text-cyan-400">
                Habibah
              </span>
            </h1>

            <h2
              className="
              mt-5
              text-2xl
              md:text-3xl
              font-semibold
              text-gray-300"
            >
              Junior{" "}
              <span className="text-cyan-400">
                Frontend Developer
              </span>
            </h2>

            <p
              className="
              mt-6
              text-gray-400
              text-lg
              leading-relaxed
              max-w-xl"
            >
              Saya adalah siswi Rekayasa Perangkat Lunak yang
              memiliki ketertarikan pada pengembangan website
              modern menggunakan React.js, Tailwind CSS,
              ASP.NET Core, dan MySQL.
              Saya senang membangun aplikasi yang responsif,
              menarik secara visual, dan mudah digunakan.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-10">

              <a
                href="#contact"
                className="
                px-8 py-3
                rounded-xl
                bg-cyan-500
                hover:bg-cyan-600
                text-white
                font-semibold
                transition-all
                hover:scale-105"
              >
                Contact Me
              </a>

              <a
                href="/Cv-Bunga Z.pdf"
                download
                className="
                px-8 py-3
                rounded-xl
                border border-cyan-500
                text-white
                font-semibold
                hover:bg-cyan-500/10
                transition-all"
              >
                Download CV
              </a>

            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-12">


            </div>

          </div>

          {/* RIGHT */}
          <div className="flex justify-center lg:justify-end">

            <div className="relative">

              {/* Glow */}
              <div
                className="
                absolute inset-0
                bg-cyan-500/20
                blur-[100px]
                rounded-full"
              />

              {/* Outer Ring */}
              <div
                className="
                relative
                w-[320px]
                h-[320px]
                md:w-[450px]
                md:h-[450px]
                rounded-full
                p-3
                bg-gradient-to-br
                from-cyan-500/30
                to-blue-500/30"
              >

                {/* Inner Ring */}
                <div
                  className="
                  w-full
                  h-full
                  rounded-full
                  overflow-hidden
                  border-4 border-cyan-400/40"
                >
                  <img
                    src={bunga}
                    alt="Bunga Zaskia"
                    className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-110
                    transition-all
                    duration-700"
                  />
                </div>

              </div>

              {/* Floating Card */}
              <div
                className="
                absolute
                bottom-0
                left-1/2
                -translate-x-1/2
                translate-y-1/2

                px-6 py-3
                rounded-2xl

                bg-[#111827]
                border border-cyan-500/20

                backdrop-blur-lg"
              >
                <h3 className="text-white font-semibold">
                  Frontend Developer
                </h3>

                <p className="text-cyan-400 text-sm">
                  React • Tailwind • ASP.NET
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;