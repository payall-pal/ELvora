import { motion } from "motion/react";
import Navbar from "./components/navbar";

const Home = () => {
  return (
    <section className="relative min-h-[750px] h-screen w-full overflow-hidden bg-[#DBEAFE]">

      {/* BACKGROUND IMAGE */}
      <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90"
        alt="Modern luxury architecture"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/25" />

      {/* NAVBAR */}
      <div className="relative z-30">
        <Navbar />
      </div>

      {/* MAIN HEADING */}
      <div className="
        absolute z-10 text-white leading-[0.85]
        left-5 bottom-[280px]
        sm:left-8 sm:bottom-[260px]
        md:left-12 md:bottom-[250px]
        lg:left-16 lg:bottom-[240px]
        xl:left-24 xl:bottom-[250px]
      ">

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
          className="
            text-[clamp(4.5rem,13vw,12rem)]
            font-bold tracking-[-0.07em]
          "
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
          className="
            ml-8 sm:ml-12 md:ml-20 lg:ml-28
            text-[clamp(4.5rem,13vw,12rem)]
            font-bold tracking-[-0.07em]
          "
        >
          Spaces
        </motion.h3>

      </div>

      {/* SUB HEADING */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2 }}
        className="
          absolute z-10 text-white
          left-5 bottom-30
          sm:left-8 sm:bottom-30
          md:left-16 md:bottom-20
          lg:left-20 lg:bottom-22
          xl:left-26 xl:bottom-18
          text-base sm:text-lg md:text-xl lg:text-2xl
          leading-snug
        "
      >
        <h4>Your vision of the perfect home</h4>
        <h4>deserves the</h4>

        <h4>
          <span className="
            text-[#080F1A]
            text-xl sm:text-2xl md:text-3xl
            font-medium
          ">
            perfect space
          </span>
        </h4>

        <h4>Let us help you find it.</h4>
      </motion.div>

      {/* BOTTOM RIGHT GLASS CARDS */}
      <div className="
        absolute z-20 flex flex-col gap-3
        right-4 top-30
        sm:right-6 sm:top-30
        md:right-10 md:top-32
        lg:right-12 lg:top-34
      ">

        {/* CARD 1 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="
            w-32 h-20 p-3
            sm:w-40 sm:h-24 sm:p-4
            md:w-48 md:h-24
            lg:w-56 lg:h-28 lg:p-5
            rounded-xl md:rounded-2xl
            text-white
            bg-white/[0.10] backdrop-blur-md
            border border-white/25
            shadow-lg shadow-black/10
            cursor-pointer
          "
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light">
            15
          </h2>

          <p className="text-[9px] sm:text-[10px] md:text-xs tracking-widest mt-2 text-white/80">
            YEARS OF EXPERIENCE
          </p>
        </motion.div>
        {/* CARD 2 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="
            w-32 h-20 p-3
            sm:w-40 sm:h-24 sm:p-4
            md:w-48 md:h-24
            lg:w-56 lg:h-28 lg:p-5
            rounded-xl md:rounded-2xl
            text-white
            bg-white/[0.10] backdrop-blur-md
            border border-white/25
            shadow-lg shadow-black/10
            cursor-pointer
          "
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light">
            120
          </h2>

          <p className="text-[9px] sm:text-[10px] md:text-xs tracking-widest mt-2 text-white/80">
            HOMES DELIVERED
          </p>
        </motion.div>

      </div>

      {/* BOTTOM CENTER CONTACT BUTTON */}
      <a
        href="#contact"
        className="
          absolute z-30
          bottom-10 
          sm:bottom-10
          left-1/2 -translate-x-1/2
        "
      >
        <motion.div
          whileHover={{
            y: -3,
            opacity: 0.8
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut"
          }}
          className="
            whitespace-nowrap
            px-6 py-2.5 sm:px-8 sm:py-3
            rounded-full
            bg-white/80 backdrop-blur-lg
            text-black text-xs sm:text-sm
            border border-white/50
            hover:bg-white transition
            cursor-pointer
          "
        >
          Contact Us ↗
        </motion.div>
      </a>

    </section>
  );
};

export default Home;