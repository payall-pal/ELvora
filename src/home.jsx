
import { motion } from "motion/react";
import Navbar from "./components/navbar";


const Home = () => {


  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#DBEAFE]">

      {/* BACKGROUND IMAGE */}
      <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90"
        alt="Modern luxury architecture"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/20" />

      {/* NAVBAR */}

        <Navbar />

      {/* MAIN HEADING */}
<div className="absolute bottom-50 left-30 z-10 text-white leading-none">

  {/* ELVORA */}
  <motion.h3
    initial={{
      opacity: 0,
      y: 100,
      filter: "blur(9px)"
    }}
    animate={{
      opacity: 1,
      y: 0,
      filter: "blur(0px)"
    }}
    transition={{
      duration: 2.3,
      delay: 1,
      ease: [0.22, 1, 0.36, 1]
    }}
    className="text-[12rem] md:text-[10rem] font-bold"
  >
    Elvora
  </motion.h3>


  {/* SPACES */}
  <motion.h3
    initial={{
      opacity: 0,
      y: 100,
      filter: "blur(9px)"
    }}
    animate={{
      opacity: 1,
      y: 0,
      filter: "blur(0px)"
    }}
    transition={{
      duration: 2,
      delay: 1.5,
      ease: [0.22, 1, 0.36, 1]
    }}
    className="ml-20 md:ml-[20rem] text-[12rem] md:text-[10rem] font-bold"
  >
    Spaces
  </motion.h3>

</div>


      {/* BOTTOM RIGHT GLASS CARDS */}
<div className="absolute bottom-12 right-10 z-20
  flex flex-col gap-4">

  {/* GLASS CARD 1 */}
  <motion.div
    whileHover={{ scale: 1.06 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="w-48 md:w-60 h-28 p-5
      rounded-2xl text-white
      bg-white/[0.10] backdrop-blur-md
      border border-white/25
      shadow-lg shadow-black/10
      cursor-pointer"
  >

    <h2 className="text-4xl font-light">15</h2>

    <p className="text-xs tracking-widest mt-2 text-white/80">
      YEARS OF EXPERIENCE
    </p>

  </motion.div>


  {/* GLASS CARD 2 */}
  <motion.div
    whileHover={{ scale: 1.06 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="w-48 md:w-60 h-28 p-5
      rounded-2xl text-white
      bg-white/[0.10] backdrop-blur-md
      border border-white/25
      shadow-lg shadow-black/10
      cursor-pointer"
  >

    <h2 className="text-4xl font-light">120</h2>

    <p className="text-xs tracking-widest mt-2 text-white/80">
      HOMES DELIVERED
    </p>

  </motion.div>

</div>


      {/* BOTTOM CENTER CONTACT BUTTON */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30">

        <motion.button
  whileHover={{
    y: -3,
    opacity: 0.6
  }}
  transition={{
    duration: 0.3,
    ease: "easeOut"
  }}
  className="px-8 py-3 rounded-full
          bg-white/80 backdrop-blur-lg
          text-black text-sm
          border border-white/50
          hover:bg-white transition cursor-pointer"
>
  Contact Us ↗
</motion.button>
      </div>




    </div>






  )
}





export default Home
