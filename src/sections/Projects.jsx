import { h3, image } from "framer-motion/client";
import { useMemo, useRef, useState } from "react";
import photo1 from "../assets/photo1.JPG";
import img1 from "../assets/img1.jpeg";
import photo2 from "../assets/photo2.png";
import img2 from "../assets/img2.jpeg";
import photo3 from "../assets/photo3.png";
import img3 from "../assets/img3.jpeg";
import img4 from "../assets/ro_services.jpeg";
import img5 from "../assets/e-coomerce.jpeg";
import img6 from "../assets/innovadigits.jpeg";
import img7 from "../assets/zakaadash.jpeg";
import img8 from "../assets/uxperta.jpeg";
import img9 from "../assets/nawahtech.jpeg";
import img10 from "../assets/daman.jpeg";
import img11 from "../assets/book-fair-award.png";
import img12 from "../assets/darb-alfinjal.png";
import img13 from "../assets/ant.png";
import { AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { motion } from "framer-motion";

const useIsMobile = (query = "(max-width: 639px)") => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useState(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const handler = (e) => setIsMobile(e.matches);

    mql.addEventListener("change", handler);
    setIsMobile(mql.matches);
    return () => mql.removeEventListener("change", handler);
  }, [query]);
  return isMobile;
};

export default function Projects() {
  const isMobile = useIsMobile();
  const scenRef = useRef(null);

  const projects = useMemo(
    () => [
      {
        title: "ANT",
        link: "https://engage.moc.gov.sa/ant",
        bgColor: "#0c081e",
        image: img13,
      },
      {
        title: "Darb alfinjal",
        link: "https://engage.moc.gov.sa/darb-alfinjal",
        bgColor: "#4c372c",
        image: img12,
      },
      {
        title: "Book Fair Award",
        link: "https://engage.moc.gov.sa/book-fair-award/",
        bgColor: "#11222d",
        image: img11,
      },
      {
        title: "daman",
        link: "https://www.chi.gov.sa/pages/Home.aspx",
        bgColor: "#1b8354",
        image: img10,
      },
      {
        title: "innovadigits",
        link: "https://innovadigits.com/",
        bgColor: "#6f51f8",
        image: img6,
      },

      {
        title: "Zakaadash",
        link: "https://zakaadash.com/",
        bgColor: "#006DC1",
        image: img7,
      },
      {
        title: "UXPerta",
        link: "https://uxperta.com/",
        bgColor: "#1E96FC",
        image: img8,
      },
      {
        title: "nawahtech",
        link: "https://nawahtech.com/",
        bgColor: "#020F4C",
        image: img9,
      },
      {
        title: "RO Service",
        link: "https://ro-service-eight.vercel.app/",
        bgColor: "#f6339a",
        image: img4,
      },
      {
        title: "E-Commerce",
        link: "https://e-commerce-pi-five-84.vercel.app/",
        bgColor: "#0090f0",
        image: img5,
      },
      {
        title: "NFTALIEN",
        link: "https://abdallahnegm.github.io/NFTALIEN/",
        bgColor: "#23e686",
        image: img1,
      },

      {
        title: "Digital Agency",
        link: "https://abdallahnegm.github.io/digital/",
        bgColor: "#1ccabd",
        image: img2,
      },
      {
        title: "Landing Page",
        link: "https://abdallahnegm.github.io/landing-page/",
        bgColor: "#a5539d",
        image: img3,
      },
    ],
    [isMobile],
  );

  const { scrollYProgress } = useScroll({
    target: scenRef,
    offset: ["start start", "end end"],
  });
  const thresholds = projects.map((_, i) => (i + 1) / projects.length);
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const index = thresholds.findIndex((t) => v <= t);
    setActiveIndex(index === -1 ? thresholds.length - 1 : index);
  });

  const activeProject = projects[activeIndex];

  return (
    <section
      ref={scenRef}
      style={{
        height: `${100 * projects.length}vh`,
        backgroundColor: activeProject.bgColor,
        transition: "background-color 400ms ease",
      }}
      id="projects"
      className="relative text-white"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
        <h2
          className={`text-3xl font-semibold z-10 text-center ${isMobile ? "my-4" : "my-8"}`}
        >
          My Work
        </h2>
        <div
          className={`relative flex-1 flex items-center justify-center w-full ${isMobile ? "-mt-4 " : ""}`}
        >
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${index === activeIndex ? "opacity-100 z-20" : "opacity-0 z-0 h-0 sm:z-10"}`}
              style={{ width: "85%", maxWidth: "1200px" }}
            >
              <AnimatePresence mode="wait">
                {activeIndex === index && (
                  <motion.h3
                    key={project.title}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 30 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={`block text-center text-[clamp(2rem,6vw,5rem)] text-white/95 sm:absolute sm:-top-20 sm:left-[35%] lg:left-[-5%] sm:mb-0 italic font-semibold
              ${isMobile ? "-mt-10" : ""}`}
                    style={{
                      zIndex: 5,
                      textAlign: isMobile ? "center" : "left",
                    }}
                  >
                    {project.title}
                  </motion.h3>
                )}
              </AnimatePresence>
              <div
                className={`relative w-full overflow-hidden bg-black/20 shadow-2xl
          md:shadow-[0_35px_60px_-15px_rgba(0,0,0,0.7)] ${isMobile ? "mb-6 rounded-lg" : "mb-10 sm:mb-12 rounded-xl"} h-[62vh] sm:h-[66vh]`}
                style={{ zIndex: 10, transition: "box-shadow 250ms ease" }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover drop-shadow-xl md:drop-shadow-2xl"
                  style={{
                    position: "relative",
                    zIndex: 10,
                    filter: "drop-shadow(0,16px 40px rgba(0,0,0,0.65))",
                    transition: "filter 200ms ease",
                  }}
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    zIndex: 11,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 40%)",
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <div
          className={`flex items-center justify-center w-full ${isMobile ? "bottom-[-20px]" : "bottom-[-10px]"} gap-2 sm:gap-10 z-10 mt-2 sm:mt-4 mb-4 sm:mb-8`}
        >
          <div className={`z-999`}>
            <a
              href={activeProject?.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-6 py-2 font-semibold w-fit border border-white/80 rounded-lg bg-white text-black hover:bg-gray-200 transition-all"
              aria-label={`View $(activeProject?.title) Project`}
            >
              Visit Project
            </a>
          </div>
          <div className={` z-999`}>
            <a
              href="https://abdallahnegm.github.io/porto/#project"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-6 py-2 font-semibold w-fit border border-white/80 rounded-lg bg-white text-black hover:bg-gray-200 transition-all"
              aria-label={`View $(activeProject?.title) Project`}
            >
              View All Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
