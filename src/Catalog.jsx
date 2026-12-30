import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import Navbar from "./components/navbar";

const properties = [
    {
        id: 1,
        name: "Office Spaces",
        category: "COMMERCIAL",
        number: "01",
        description: "Premium workspaces for modern businesses.",
        image:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=90",
    },
    {
        id: 2,
        name: "Warehouse Spaces",
        category: "INDUSTRIAL",
        number: "02",
        description: "Strategic spaces for storage and operations.",
        image:
            "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=90",
    },
    {
        id: 3,
        name: "Commercial Land",
        category: "LAND",
        number: "03",
        description: "Land opportunities for future developments.",
        image:
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=90",
    },
    {
        id: 4,
        name: "Retail Spaces",
        category: "COMMERCIAL",
        number: "04",
        description: "High-potential spaces for retail businesses.",
        image:
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=90",
    },
    {
        id: 5,
        name: "Corporate Buildings",
        category: "CORPORATE",
        number: "05",
        description: "Standalone properties for growing enterprises.",
        image:
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=90",
    },
    {
        id: 6,
        name: "Industrial Spaces",
        category: "INDUSTRIAL",
        number: "06",
        description: "Functional properties for industrial growth.",
        image:
            "https://images.unsplash.com/photo-1565610222536-ef125c59da2e?auto=format&fit=crop&w=1000&q=90",
    },
];

const Catalog = () => {
    const scrollRef = useRef(null);
    const [scrollPosition, setScrollPosition] = useState(0);
    const [maxScroll, setMaxScroll] = useState(0);

    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return;

        const updateScroll = () => {
            setScrollPosition(container.scrollLeft);
            setMaxScroll(container.scrollWidth - container.clientWidth);
        };

        updateScroll();

        container.addEventListener("scroll", updateScroll);
        window.addEventListener("resize", updateScroll);

        return () => {
            container.removeEventListener("scroll", updateScroll);
            window.removeEventListener("resize", updateScroll);
        };
    }, []);

    const scrollCards = (direction) => {
        if (!scrollRef.current) return;

        scrollRef.current.scrollBy({
            left: direction === "right" ? 380 : -380,
            behavior: "smooth",
        });
    };

    return (
        <main className="min-h-screen w-full bg-[#DBEAFE] text-[#111827]">

            <Navbar theme="light" />

            <section className="grid grid-cols-1 lg:grid-cols-3 min-h-[calc(100vh-80px)]">

                {/* LEFT 1/3 - INFORMATION PANEL */}

                <div className="relative lg:col-span-1 px-8 md:px-12 lg:px-14
          py-16 lg:py-24 flex flex-col justify-between
          bg-[#DBEAFE] z-20">

                    <div>

                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="text-xs tracking-[0.3em] text-[#777777] mb-10"
                        >
                            ELVORA SPACES
                        </motion.p>

                        <motion.h1
                            initial={{ opacity: 0, y: 35 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="text-6xl md:text-7xl xl:text-8xl
              font-semibold tracking-tight leading-[0.95]"
                        >
                            Property
                            <br />
                            Catalog<span className="text-[#777777]">.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="text-sm text-gray-600 leading-7
              mt-8 max-w-sm"
                        >
                            Explore a curated collection of commercial
                            properties, premium workspaces and industrial
                            opportunities designed for business growth.
                        </motion.p>

                    </div>


                    {/* BOTTOM INFORMATION */}

                    <div className="mt-16 lg:mt-0">

                        <div className="border-t border-[#777777]/40 pt-5">

                            <p className="text-xs tracking-widest text-gray-600">
                                EXPLORE OUR COLLECTION
                            </p>

                           

                        </div>

                    </div>

                </div>


                {/* RIGHT 2/3 - HORIZONTAL PROPERTY GALLERY */}

                <div className="lg:col-span-2 relative min-w-0
          flex flex-col justify-center py-12 lg:py-20
          overflow-hidden">

                    {/* TOP BAR */}

                    <div className="px-6 md:px-10 flex justify-between
            items-center mb-8">

                        <p className="text-xs tracking-[0.2em] text-gray-600">
                            OUR PROPERTIES
                        </p>

                        <div className="flex gap-3">

                            <button
                                onClick={() => scrollCards("left")}
                                className="h-11 w-11 rounded-full border
                border-[#777777]/40 flex items-center
                justify-center hover:bg-[#111827]
                hover:text-white transition"
                                aria-label="Previous properties"
                            >
                                ←
                            </button>

                            <button
                                onClick={() => scrollCards("right")}
                                className="h-11 w-11 rounded-full bg-[#111827]
                text-white flex items-center justify-center
                hover:bg-[#777777] transition"
                                aria-label="Next properties"
                            >
                                →
                            </button>

                        </div>

                    </div>


                    {/* HORIZONTAL SCROLL AREA */}

                    <div
                        ref={scrollRef}
                        className="flex gap-5 overflow-x-auto
                        overflow-y-hidden px-6 md:px-10 pb-6
                        scroll-smooth
                        [scrollbar-width:none]
                        [&::-webkit-scrollbar]:hidden"
                    >

                        {properties.map((property, index) => (

                            <motion.div
                                key={property.id}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.1,
                                }}
                                className="group flex-none
                w-[75%] sm:w-[55%]
                lg:w-[calc((100%-30px)/2.5)]
                cursor-pointer"
                            >

                                {/* PROPERTY IMAGE */}

                                <div className="relative h-[380px] md:h-[460px]
                  overflow-hidden rounded-[25px]
                  bg-[#111827]">

                                    <img
                                        src={property.image}
                                        alt={property.name}
                                        className="w-full h-full object-cover
                    transition-transform duration-700
                    group-hover:scale-105"
                                    />

                                    {/* IMAGE OVERLAY */}

                                    <div className="absolute inset-0
                    bg-gradient-to-t from-black/50
                    via-transparent to-black/10" />

                                    {/* TOP CATEGORY */}

                                    <div className="absolute top-5 left-5">

                                        <span className="text-[10px] tracking-[0.2em]
                      text-white border border-white/50
                      rounded-full px-4 py-2
                      backdrop-blur-md bg-black/10">
                                            {property.category}
                                        </span>

                                    </div>

                                    {/* BOTTOM NUMBER */}

                                    <div className="absolute bottom-5 right-5
                    text-white text-sm tracking-widest">
                                        / {property.number}
                                    </div>

                                </div>


                                {/* PROPERTY DETAILS */}

                                <div className="pt-5 flex justify-between
                  items-start gap-3">

                                    <div>

                                        <h2 className="text-xl md:text-2xl
                      font-semibold tracking-tight">
                                            {property.name}
                                        </h2>

                                        <p className="text-xs text-gray-500 mt-2
                      leading-5 max-w-[220px]">
                                            {property.description}
                                        </p>

                                    </div>

                                    <motion.div
                                        whileHover={{ rotate: 45 }}
                                        className="h-10 w-10 shrink-0
                    rounded-full border border-[#777777]/40
                    flex items-center justify-center
                    group-hover:bg-[#111827]
                    group-hover:text-white transition-colors"
                                    >
                                        ↗
                                    </motion.div>

                                </div>

                            </motion.div>

                        ))}

                    </div>


                    {/* BOTTOM SCROLL INDICATOR */}

                    {/* INTERACTIVE DRAG SCROLLBAR */}

                    <div className="px-6 md:px-10 mt-8 flex items-center gap-6">

                        {/* DRAGGABLE LINE */}

                        <input
                            type="range"
                            min={0}
                            max={maxScroll || 1}
                            value={Math.min(scrollPosition, maxScroll || 1)}
                            onChange={(e) => {
  if (!scrollRef.current) return;

  scrollRef.current.scrollLeft = Number(e.target.value);
}}
                            aria-label="Scroll through property cards"
                            className="
      w-full
      h-[3px]
      cursor-grab
      active:cursor-grabbing
      appearance-none
      rounded-full
      outline-none

      [&::-webkit-slider-runnable-track]:h-[3px]
      [&::-webkit-slider-runnable-track]:rounded-full

      [&::-webkit-slider-thumb]:appearance-none
      [&::-webkit-slider-thumb]:h-[12px]
      [&::-webkit-slider-thumb]:w-[35px]
      [&::-webkit-slider-thumb]:rounded-full
      [&::-webkit-slider-thumb]:bg-[#111827]
      [&::-webkit-slider-thumb]:mt-[-4.5px]
      [&::-webkit-slider-thumb]:cursor-grab

      [&::-moz-range-track]:h-[3px]
      [&::-moz-range-track]:rounded-full

      [&::-moz-range-thumb]:h-[12px]
      [&::-moz-range-thumb]:w-[35px]
      [&::-moz-range-thumb]:rounded-full
      [&::-moz-range-thumb]:bg-[#111827]
      [&::-moz-range-thumb]:border-0
    "
                            style={{
                                background: `linear-gradient(to right, #111827 ${maxScroll > 0
                                        ? (scrollPosition / maxScroll) * 100
                                        : 0
                                    }%, rgba(119,119,119,0.3) ${maxScroll > 0
                                        ? (scrollPosition / maxScroll) * 100
                                        : 0
                                    }%)`,
                            }}
                        />

                        {/* LABEL */}

                        <span className="
    shrink-0
    text-[10px]
    tracking-[0.2em]
    text-gray-500
    whitespace-nowrap
  ">
                            DRAG TO EXPLORE
                        </span>

                    </div>

                </div>

            </section>

        </main>
    );
};

export default Catalog;
