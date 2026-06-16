import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6"
      data-aos="fade-up"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold text-white">
          Contact <span className="text-cyan-400">Me</span>
        </h2>

        <div className="w-24 h-1 bg-cyan-400 mx-auto mt-4 rounded-full mb-12"></div>

        <div
          className="
          bg-[#111827]/50
          backdrop-blur-lg
          border border-cyan-500/10
          rounded-3xl
          p-10"
        >
          <div className="space-y-6 text-lg">
            <p className="text-gray-300">
              📧 Email :
              <span className="text-cyan-400">
                {" "}zaskiabunga119@gmail.com
              </span>
            </p>

            <p className="text-gray-300">
              📱 Phone :
              <span className="text-cyan-400">
                {" "}+62 858-6375-4157
              </span>
            </p>

            <p className="text-gray-300">
              📍 Location :
              <span className="text-cyan-400">
                {" "}Tangerang Selatan, Indonesia
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;