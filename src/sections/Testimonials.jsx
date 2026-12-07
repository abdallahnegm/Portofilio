import m1 from "../assets/m1.PNG"
import m2 from "../assets/m2.PNG"
import w1 from "../assets/w1.PNG"
import w2 from "../assets/w2.PNG"
import { motion } from "framer-motion";

const testimonials = [
  {
    name:"Ahmed Hassan",
    role:"Business Owner",
    review:"He is extremely reliable and talented. The website was delivered on time with high quality and great attention to detail. I’m very satisfied with the result.",
    image:m1
  },
  {
    name:"Sarah Ahmed",
    role:"Startup Founder",
    review:"Working with him was a pleasure. He understood my vision perfectly and turned it into a clean, modern, and functional website. Truly professional work.",
    image:w1
  },
  {
    name:"Mohamed El-Sayed",
    role:"Marketing Manager",
    review:"I had an excellent experience working with him on my website. He was professional, detail-oriented, and delivered everything exactly as requested. The final result exceeded my expectations.",
    image:m2
  },
  {
    name:"Lina Mostafa",
    role:"Content Creator",
    review:"He did an outstanding job building my website from start to finish. His skills, creativity, and fast response made the whole process smooth and stress-free. Highly recommended.",
    image:w2
  },
];

export default function Testimonials(){
  return (
    <section id="testimonials" className='relative min-h-screen bg-black text-white flex flex-col items-center justify-between px-6 py-20 '>
      <motion.h2 className="text-4xl mb-16 font-bold text-center"
      initial={{y:-50 , opacity:0} }
      animate={{y:0 , opacity:1}}
      transition={{duration:0.6}}
      >
        What Pepole Say
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10 max-w-6xl w-full">
      {
        testimonials.map((testimonial , index) => (
          <motion.div key={index}
          initial={{y:50 , opacity:0} }
          whileInView={{y:0 , opacity:1}}
          transition={{duration:0.6 , delay:0.2 * index}}
          viewport={{once:true }}
          className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 flex flex-col items-center text-center transform transition duration-500
          hover:scale-105 hover:-rotate-1">
            <img src={testimonial.image} alt={testimonial.name} className="w-20 h-20 border-2 border-white/40 rounded-full object-cover mb-4" loading="lazy" />
            <p className="text-gray-200 italic mb-4">
              {testimonial.review}
            </p>
            <h3 className="text-lg font-semibold">
              {testimonial.name}
            </h3>
            <p className="text-gray-400 text-sm">
              {testimonial.role}
            </p>
            </motion.div>
        ))
      }
      </div>

    </section>
  )
}
