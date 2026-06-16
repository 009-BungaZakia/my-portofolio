import React from "react";

const projects = [
  {
    title: "E-Bengkel Management System",
    status: "Completed",
    description:
      "Sistem manajemen bengkel dengan role-based authentication, service management, approval workflow, tracking progress, dan PDF invoice.",
    tech: ["React", "ASP.NET Core", "MySQL"],
    features: [
      "Role Based Login",
      "Service Progress Tracking",
      "Approval Workflow",
      "PDF Invoice",
    ],
    image: "/ebengkel.png",
    github: "#",
    demo: "#",
  },
  {
    title: "Smart Cashier",
    status: "On Going",
    description:
      "Aplikasi kasir modern dengan dashboard, manajemen produk, transaksi, laporan penjualan, dan inventory tracking.",
    tech: ["React", "ASP.NET Core", "MySQL"],
    features: [
      "POS System",
      "Inventory Tracking",
      "Sales Report",
      "Dashboard Analytics",
    ],
    image: "/smartcashier.png",
    github: "#",
    demo: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-24 px-6 overflow-hidden"
      data-aos="fade-up"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Projects */}
        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="
              bg-[#111827]/50
              backdrop-blur-lg
              border border-cyan-500/10
              rounded-3xl
              overflow-hidden
              hover:border-cyan-400/40
              hover:-translate-y-2
              transition-all duration-300"
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                {/* Status */}
                <span
                  className="
                  inline-block
                  px-4 py-1
                  mb-4
                  rounded-full
                  bg-cyan-500/10
                  text-cyan-400
                  text-sm"
                >
                  {project.status}
                </span>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-5">
                  {project.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {project.features.map((feature, i) => (
                    <li
                      key={i}
                      className="text-gray-300 text-sm"
                    >
                      ✓ {feature}
                    </li>
                  ))}
                </ul>

                {/* Tech */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="
                      px-3 py-1
                      rounded-full
                      bg-cyan-500/10
                      text-cyan-400
                      text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="
                    px-5 py-2
                    rounded-lg
                    border border-cyan-400
                    text-cyan-400
                    hover:bg-cyan-400
                    hover:text-black
                    transition-all"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="
                    px-5 py-2
                    rounded-lg
                    bg-cyan-500
                    text-white
                    hover:bg-cyan-600
                    transition-all"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;