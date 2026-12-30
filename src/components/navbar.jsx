
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "HOME", path: "/" },
  { name: "ABOUT", path: "/about" },
  { name: "CATALOG", path: "/catalog" },
  { name: "REVIEW", path: "/review" },
  { name: "CONTACT", path: "/contact" },
];

const Navbar = ({ theme = "dark" }) => {
  const [menuOpen, setMenuOpen] = useState(false);
const adaptiveColor =
    theme === "light" ? "text-[#111827]" : "text-white";

  return (
    <>
      {/* NAVBAR */}

      <motion.nav
        initial={{ opacity: 0, y: -40, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{
          duration: 1.2,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed top-4 sm:top-5 md:top-6
          left-3 right-3 sm:left-5 sm:right-5 md:left-8 md:right-8
          z-50 h-14 sm:h-16 px-5 sm:px-7 md:px-8
          flex items-center justify-between
          rounded-full
          bg-white/[0.08] backdrop-blur-md
          border border-white/30"
      >

        {/* LOGO */}

        <Link
          to="/"
          className={`text-base sm:text-lg font-semibold
            tracking-wide shrink-0 ${adaptiveColor}`}
        >
          ELvora
        </Link>


        {/* DESKTOP NAVIGATION */}

        <motion.div
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
                delayChildren: 1.2,
              },
            },
          }}
          initial="hidden"
          animate="visible"
          className={`hidden lg:flex items-center
            gap-7 xl:gap-12 text-xs xl:text-sm
            tracking-widest ${adaptiveColor}`}
        >
          {navLinks.map((item) => (
            <motion.div
              key={item.name}
              variants={{
                hidden: { opacity: 0, y: -15 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              whileHover={{ y: -3, opacity: 0.6 }}
            >
              <Link to={item.path}>
                {item.name}
              </Link>
            </motion.div>
          ))}
        </motion.div>


        {/* MENU BUTTON */}

        <motion.button
          onClick={() => setMenuOpen(true)}
          whileHover={{ y: -3, opacity: 0.6 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={`text-xs sm:text-sm tracking-widest
            cursor-pointer shrink-0 ${adaptiveColor}`}
        >
          MENU +
        </motion.button>

      </motion.nav>


      {/* FULL SCREEN MENU */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              y: "-100%",
              opacity: 0,
              filter: "blur(15px)",
            }}
            animate={{
              y: "0%",
              opacity: 1,
              filter: "blur(0px)",
            }}
            exit={{
              y: "-100%",
              opacity: 0,
              filter: "blur(15px)",
            }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-[100]
              bg-[#111827]/95 backdrop-blur-xl
              border-b border-white/20 text-white"
          >

            {/* CLOSE BUTTON */}

            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-5 right-5
                sm:top-7 sm:right-8
                text-4xl font-light cursor-pointer
                hover:rotate-90 transition-transform duration-300"
            >
              ×
            </motion.button>


            {/* MENU CONTENT */}

            <div className="absolute inset-0 flex flex-col
              items-center justify-center px-5">

              <p className="text-[10px] sm:text-xs
                tracking-[0.35em] text-white/40 mb-8">
                ELVORA SPACES / NAVIGATION
              </p>

              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      delayChildren: 0.4,
                      staggerChildren: 0.15,
                    },
                  },
                }}
                className="flex flex-col items-center
                  gap-4 sm:gap-5 md:gap-6"
              >
                {navLinks.map((item, index) => (
                  <motion.div
                    key={item.name}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.7,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                    whileHover={{ x: 12, opacity: 0.5 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setMenuOpen(false)}
                      className="text-3xl sm:text-4xl
                        md:text-5xl lg:text-6xl
                        font-light tracking-widest
                        cursor-pointer"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>


              {/* BOTTOM LABEL */}

              <p className="absolute bottom-8
                text-[10px] tracking-[0.3em]
                text-white/40">
                SPACES THAT INSPIRE.
              </p>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
};

export default Navbar;
