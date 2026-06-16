import React from "react";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    skills: [
      "ASP.NET Core",
      "Laravel",
      "REST API",
      "MySQL",
    ],
  },
  {
    title: "Tools & Design",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Figma",
      "Canva",
      "Microsoft Office",
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-24 px-6 overflow-hidden"
      data-aos="fade-up"
    >
      {/* Glow Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute left-10 top-20
          w-80 h-80
          bg-cyan-500/10
          blur-3xl rounded-full"
        />

        <div
          className="absolute right-10 bottom-20
          w-80 h-80
          bg-blue-500/10
          blur-3xl rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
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
              <h3 className="text-2xl font-bold text-white mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="
                    px-4 py-2
                    rounded-full
                    bg-cyan-500/10
                    text-cyan-400
                    font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;