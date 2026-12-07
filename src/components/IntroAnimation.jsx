import { AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion";

export default function IntroAnimation({onFinish}){
  const greetings = useMemo(() => [
    "Hi, I'm Negm",
    "I'm a Web Developer",
    "I'm a Frontend Developer",
    "I'm a React Developer",
    
    ], []);
    const [index, setIndex] = useState(0);
    const [visible, setVisible] = useState(true );

    useEffect(() => {
      if(index < greetings.length-1){
        const id = setInterval(() => setIndex((p) => p + 1), 800);
        return () => clearInterval(id);
      }
      else{
        const t = setTimeout(() => setVisible(false), 300);
        return () => clearTimeout(t);
      }
      } , [index, greetings.length]);
  

  return(
  <AnimatePresence onExitComplete={onFinish}>
    {visible && (
      <motion.div key="greeting" className="text-center fixed inset-0 z-9999 bg-black flex justify-center items-center h-screen overflow-hidden"
      initial={{y:0}}
      exit={{y: "-100%"}}
      transition={{duration: 1.05 , ease: [0.22, 1 ,0.36 , 1]}}
      >

        <motion.h1 key={index} 
        className="text-5xl md:text-7xl lg:text-8xl font-bold text-white"
        initial={{opacity: 0 , y: 20}}
        animate={{opacity: 1 , y: 0}}
        exit={{opacity: 0 , y: -20}}
        transition={{duartion: 0.12}} 
        >
          {greetings[index]}
        </motion.h1>
      </motion.div>
    )}
  
  </AnimatePresence>


)
}