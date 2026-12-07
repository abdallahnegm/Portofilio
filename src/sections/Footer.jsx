import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";
const social = [
  {
    name: "Github",
    url: "https://github.com/abdallahnegm",
    icon:FaGithub,
  },
  {
    name: "Linkedin",
    url: "https://www.linkedin.com/in/abdallah-negm-3b1251175/",
    icon:FaLinkedin,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/abdallhnegm/",
    icon:FaInstagram,
  },
]
const glowVariants = {
  intitial: { sacle:1 , y:0 , fillter:"drop-shadow(0 0 0 rgba(0,0, 0, 0))"},
  hover: { sacle:1.2 , y:-3 , fillter:"drop-shadow(0 0 8px rgba(13,88, 204, 0.9)) drop-shadow(0 0 18px rgba(16,105, 129, 0.8))" , transition:{type:"spring" , stiffness:300 , damping:15}},
  tap: { sacle:0.9 , y:0 , transition:{duration:0.08 }},

}
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(55%_60%_at_70%_35%,rgba(13,88,202,0.35),transparent_70%)]" />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(50%_55%_at_30%_70%,rgba(16,185,129,0.30),transparent_70%)]" />
        <motion.div className="relative z-10 px-4 sm:px-8 lg:px-10 py-16 md:py-20 flex flex-col items-center text-center space-y-6"
        intitial={{opacity:0 , y:30}}
        whileInView={{opacity:1 , y:0}}
        transition={{duration:0.8}}
        >
            <h1 className="text-center leading-none font-semibold text-white select-none"
            style={{
                fontSize:"clamp(3rem,5vw,14rem)",
                letterSpacing:"0.02em",
                lineHeight:0.9,
                padding:"0 3vw",
                whiteSpace:"nowrap",
                textShadow:"0 2px 18px rgba(0,0,0,0.45)"
            }}
            >
                Abdallah Negm
            </h1>
            <div className="h-[3px] w-24 md:w-32 rounded-full bg-gradient-to-r from-[#0d58cc] via-cyan-300 to-emerald-400" />

            <div className="flex gap-5 text-2xl md:text-3xl">
            {
                social.map((item , index) => (
                  <motion.a key={index} href={item.url} target="_blank" rel="noopener noreferrer" 
                  variants={glowVariants} intitial="intitial" whileHover="hover" whileTap="tap"
                  className=" text-gray-300 transition duration-300 inline-flex items-center justify-center">
                    <item.icon />
                  </motion.a>
                ))
            }
            </div>
            <p className="text-gray-300 italic max-w-xl">
                "Success is when preparation meets opportunity."
            </p>
            <p className="text-gray-400 text-xs">
                &copy; Abdallah Negm 2025 - All rights reserved.
            </p>

        </motion.div>
    </footer>
  )
}
