import { motion } from "framer-motion";
import p from "../assets/me.jpeg";

export default function About() {
  const stats = [
    {
      name: "Years of Experience",
      value: "3+",
    },
    {
      name: "Speciality",
      value: "Frontend Development",
    },
    {
      name: "Focus on",
      value: "Performance & UX",
    },
  ];
  const glows = [
    "-top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px]",
    "bottom-0 right-10 w-[420px] h-[420px] opacity-15 blur-[140px] delay-300",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-10 blur-[100px]",
  ];
  return (
    <section
      id="about"
      className="min-h-screen w-full flex items-center justify-center relative bg-black text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        {glows.map((glow, index) => (
          <div
            key={index}
            className={`absolute ${glow} bg-gradient-to-r rounded-b-full from-[#302b63] via-[#00bf8f] to-[#1cd8d2] animate-pulse`}
          ></div>
        ))}
      </div>
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-10 lg:mx-12 py-20 flex flex-col gap-12">
        <motion.div
          className="flex md:flex-row flex-col items-center md:items-stretch gap-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.div
            className="relative w-[160px] h-[160px] md:w-[200px] md:h-[200px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#1cd8d2] to-[#302b63]/20 border border-[#1cd8d2]/25  "
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
          >
            <img src={p} alt="me" className="absolute inset-0" />
          </motion.div>

          <div className="flex flex-1 flex-col justify-center text-center md:text-left">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#1cd8d2]">
              Abdallah Negm
            </h2>
            <p className="mt-2 text-lg sm:text-xl text-white/90 font-semibold">
              FrontEnd Developer
            </p>
            <p className="mt-4 leading-relaxed text-gray-300 text-base sm:text-lg max-w-2xl md:max-w-3xl">
              I'm a web developer with a passion for creating user-friendly and
              visually appealing websites. I specialize in building responsive
              and cross-platform web applications using the latest technologies
              and frameworks.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-xl">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="px-4 py-3 text-center rounded-xl border border-white/10 bg-white/5"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.05 * index }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <p className="text-sm text-gray-400">{stat.name}</p>
                  <p className="text-base font-semibold text-white">
                    {stat.value}
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="flex mt-6 flex-col sm:flex-row gap-3 sm:gap-4 justify-center sm:justify-start">
              <a
                className="inline-flex items-center justify-center rounded-lg bg-white text-black font-semibold px-5 py-3 hover:bg-gray-300 transition"
                href="#projects"
              >
                View My Work
              </a>
              <a
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white font-semibold px-5 py-3 hover:bg-white/20 transition"
                href="#contact"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            About Me
          </h3>
          <p className="leading-relaxed text-base sm:text-lg text-gray-300">
            <span className="text-[#1cd8d2]">I'm a</span>{" "}
            <span className="text-[#00bf8f]">FrontEnd Developer</span> with a
            passion for creating user-friendly and visually appealing websites.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
