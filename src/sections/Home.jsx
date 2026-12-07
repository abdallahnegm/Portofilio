import ParticlesBackground from "../components/ParticlesBackground";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import hero from "../assets/avator.png";

const social = [
  {
    name: "Github",
    url: "https://github.com/abdallahnegm",
    icon: FaGithub,
  },
  {
    name: "Linkedin",
    url: "https://www.linkedin.com/in/abdallah-negm-3b1251175/",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/abdallhnegm/",
    icon: FaInstagram,
  },
];

const glowVariants = {
  intitial: { sacle: 1, y: 0, fillter: "drop-shadow(0 0 0 rgba(0,0, 0, 0))" },
  hover: {
    sacle: 1.2,
    y: -3,
    fillter:
      "drop-shadow(0 0 8px rgba(13,88, 204, 0.9)) drop-shadow(0 0 18px rgba(16,105, 129, 0.8))",
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },
  tap: { sacle: 0.9, y: 0, transition: { duration: 0.08 } },
};
export default function Home() {
  const roles = useMemo(
    () => ["Web Developer", "Frontend Developer", "React Developer"],
    [],
  );
  const [index, setIndex] = useState(0);
  const [supIndex, setSupIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(
      () => {
        if (!deleting && supIndex < current.length) setSupIndex((v) => v + 1);
        else if (!deleting && supIndex === current.length)
          setTimeout(() => {
            setDeleting(true);
          }, 1200);
        else if (deleting && supIndex > 0) setSupIndex((v) => v - 1);
        else if (deleting && supIndex === 0) {
          setDeleting(false);
          setIndex((p) => (p + 1) % roles.length);
          setSupIndex(0);
        }
      },
      deleting ? 40 : 60,
    );
    return () => clearTimeout(timeout);
  }, [deleting, index, supIndex, roles]);
  return (
    <section
      id="home"
      className="w-full min-h-screen py-20 bg-black relative overflow-hidden flex items-center justify-center"
    >
      <ParticlesBackground />
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-gradient-to-r  from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-30 sm:opacity-20 md:opacity-10 blur-[100px] sm:blur-[130px] md:blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-gradient-to-r  from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-30 sm:opacity-20 md:opacity-10 blur-[100px] sm:blur-[130px] md:blur-[150px] animate-pulse delay-500"></div>
      </div>
      <div className="relative z-10  h-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center h-full text-center lg:text-left relative lg:pl-10">
          <div className="w-full lg:pr-24 mx-auto max-w-[48rem] ">
            <motion.div
              className="mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-wide min-h-[0.6em"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-3xl text-white">
                {roles[index].substring(0, supIndex)}
              </span>
              <span
                className="inline-block w-[4px] ml-1 bg-white animate-pulse align-middle"
                style={{ height: "1em" }}
              ></span>
              {/* <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2]">
          {roles[index].substring(supIndex)}
        </span> */}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="font-bold text-3xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] drop-shadow-2xl"
            >
              Hello, I'm
              <br />
              <span className="text-white font-bold text-3xl sm:text-6xl lg:whitespace-normal pt-2 inline-block">
                Abdallah Negm.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.2 }}
              className="mt-6 text-base sm:text-lg ms:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0"
            >
              I'm a web developer with a passion for creating user-friendly and
              visually appealing websites. I specialize in building responsive
              and cross-platform web applications using the latest technologies
              and frameworks.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="flex flex-wrap items-center lg:justify-start justify-center gap-6 mt-6 lg:mt-12"
          >
            <a
              href="#projects"
              className="px-6 py-3 rounded-full font-medium text-xl text-white bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] shadow-lg hover:scale-105 transition-all duration-500"
            >
              View My Work
            </a>
            <a
              href="../../public/Abdallah_Negm_CV.pdf"
              download
              className="px-6 py-3 rounded-full font-medium text-xl text-black bg-white shadow-lg hover:bg-gray-200 hover:scale-105 duration-500 transition-all"
            >
              my Resume
            </a>
          </motion.div>
          <div className="flex items-center lg:justify-start justify-center gap-6 mt-6 lg:mt-12 text-2xl md:text-3xl">
            {social.map((item, index) => (
              <motion.a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={glowVariants}
                intitial="intitial"
                whileHover="hover"
                whileTap="tap"
                className=" text-gray-300"
              >
                <item.icon />
              </motion.a>
            ))}
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div
            className="absolute top-1/2 -translate-y-1/2 pointer-events-none "
            style={{
              right: "10px",
              width: "min(22vw , 410px)",
              height: "min(40vw , 760px)",
              borderRadius: "50%",
              filter: "blur(38px)",
              opacity: 0.32,
              background:
                "conic-gradient(from 0deg , #1cd8d2 , #00bf8f , #302b63, #1cd8d2 )",
            }}
          ></div>

          <motion.img
            src={hero}
            alt="hero"
            className="absolute top-1/2 -translate-y-1/2 object-contain select-none pointer-events-none "
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            style={{
              right: "-30px",
              width: "min(45vw , 790px)",
              maxHeight: "90vh",
            }}
          />
        </div>
      </div>
    </section>
  );
}
