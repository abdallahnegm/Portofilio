import React, { useState, useEffect } from "react";

export default function CustomCursor(){


const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveHandler = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", moveHandler);

    return () => {
      window.removeEventListener("mousemove", moveHandler);
    };
  }, []);








  return (
    <div style={{transform:`translate(${position.x-40}px , ${position.y-40}px)`}} className="pointer-events-none fixed top-0 left-0 z-[99999]">

    <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full blur-3xl opacity-80">

    </div>

    </div>
  )

}