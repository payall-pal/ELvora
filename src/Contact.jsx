
import { motion } from "motion/react";
import Navbar from "./components/navbar"

const navLinks = [
  { name: "HOME", path: "#home" },
  { name: "ABOUT", path: "#about" },
  { name: "CATALOG", path: "#catalog" },
  { name: "REVIEW", path: "#review" },
];

const Contact = () => {
  return (
    <main className="relative min-h-screen w-full
      overflow-hidden bg-[#080F1A] text-white">

      {/* NAVBAR */}

      <Navbar theme="dark" />


      {/* Light accent */}
      <div className="absolute top-[10%] right-[3%]
  w-[350px] h-[280px]
  rounded-[45%_55%_60%_40%]
  bg-[#777777]/25
  blur-[100px]
  pointer-events-none
  -z-0"
/>

<div className="absolute bottom-[10%] left-[3%]
  w-[350px] h-[280px]
  rounded-[45%_55%_60%_40%]
  bg-[#777777]/25
  blur-[100px]
  pointer-events-none
  -z-0"
/>

      {/* BACKGROUND LIGHTING EFFECT */}

      <div className="absolute top-[-200px] right-[-150px]
        w-[500px] h-[500px] rounded-full
        bg-[#777777]/10 blur-[140px] pointer-events-none" />


      {/* MAIN CONTENT */}

      <section className="relative z-10 min-h-screen
        px-6 sm:px-10 lg:px-20 pt-36 pb-10
        flex flex-col justify-between">

        {/* TOP LABEL */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-[0.35em]
            text-white/50">
            / HAVE A SPACE IN MIND?
          </p>
        </motion.div>


        {/* CENTRAL CONTENT */}

        <div className="my-16">

          


          {/* MAIN HEADING */}

          <motion.h1
            initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 1.2,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-[4rem] sm:text-7xl
              md:text-8xl lg:text-[9rem]
              font-semibold tracking-tighter
              leading-[0.95]"
          >
            Let's make
            <br />
            <span className="text-[#777777]">
              room for
            </span>
            <br />
            something great.
          </motion.h1>


          {/* DESCRIPTION */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-9 max-w-xl
              text-sm md:text-base
              leading-7 text-white/60"
          >
            Whether you're looking for the perfect
            commercial property, exploring an investment
            opportunity or planning your next business move,
            we're here to help you find the right space.
            Let's start a conversation and turn your vision
            into something real.
          </motion.p>


          {/* EMAIL ADDRESS */}

          <motion.a
            href="mailto:hello@elvoraspaces.com"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            whileHover={{ x: 8 }}
            className="inline-flex items-center gap-4
              mt-10 pb-3 border-b border-white/40
              text-lg sm:text-2xl md:text-3xl
              font-medium tracking-tight
              hover:border-white transition-colors"
          >
            hello@elvoraspaces.com

            <span className="text-[#777777] text-2xl">
              ↗
            </span>

          </motion.a>

        </div>


        {/* BOTTOM FOOTER */}

        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="border-t border-white/15 pt-7"
        >

          <div className="flex flex-col
            md:flex-row md:items-center
            justify-between gap-8">


            {/* THANK YOU MESSAGE */}

            <div className="max-w-sm">

              <h3 className="text-lg font-semibold
                tracking-tight">
                Thank you for being here.
              </h3>

              <p className="text-xs text-white/40
                leading-6 mt-2">
                Every great space begins with a conversation.
                We look forward to being part of yours.
              </p>

            </div>


            {/* NAVIGATION LINKS */}

            <div className="flex flex-wrap
              items-center gap-x-6 gap-y-4">

              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.path}
                  className="text-[10px]
                    tracking-[0.2em]
                    text-white/50
                    hover:text-white
                    transition-colors duration-300"
                >
                  {item.name}
                </a>
              ))}

            </div>


            {/* BRAND */}

            <div className="md:text-right">

              <h3 className="text-xl font-semibold
                tracking-wide">
                Elvora<span className="text-[#777777]">.</span>
              </h3>

              <p className="text-[9px]
                tracking-[0.25em] text-white/40 mt-2">
                SPACES THAT INSPIRE
              </p>

            </div>

          </div>


          {/* COPYRIGHT */}

          <div className="flex flex-col sm:flex-row
            justify-between gap-3 mt-8 pt-5
            border-t border-white/10">

            <p className="text-[10px]
              tracking-widest text-white/30">
              © 2026 ELVORA SPACES. ALL RIGHTS RESERVED.
            </p>

            <p className="text-[10px]
              tracking-widest text-white/30">
              BUILT AROUND POSSIBILITIES.
            </p>

          </div>

        </motion.footer>

      </section>

    </main>
  );
};

export default Contact;

