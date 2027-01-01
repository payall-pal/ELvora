
import { motion } from "motion/react";


const About = () => {
  return (
    <div className="min-h-screen relative overflow-hidden w-full bg-[#080F1A] px-8 md:px-16 py-35">

        {/* IRREGULAR LIGHT ACCENT */}
<div className="absolute top-[10%] right-[3%]
  w-[350px] h-[280px]
  rounded-[45%_55%_60%_40%]
  bg-[#777777]/25
  blur-[100px]
  pointer-events-none
  -z-0"
/>

<div className="absolute top-[50%] left-[5%]
  w-[350px] h-[280px]
  rounded-[45%_55%_60%_40%]
  bg-[#777777]/25
  blur-[100px]
  pointer-events-none
  -z-0"
/>



      {/* HEADING */}
<div className="mb-12">

  <motion.h1
    initial={{
      opacity: 0,
      filter: "blur(15px)",
      y: 25
    }}
    whileInView={{
      opacity: 1,
      filter: "blur(0px)",
      y: 0
    }}
    viewport={{
      once: true,
      amount: 1
    }}
    transition={{
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1]
    }}
    className="text-8xl md:text-[9rem] font-light
      tracking-tight text-[#777777]"
  >
    About Us
  </motion.h1>

  <div className="w-20 h-[2px] bg-[#B69B7D] mt-5" />

</div>


      {/* ABOUT PARAGRAPH */}
      <div className="grid grid-cols-6 gap-4 mb-20">

        {/* EMPTY LEFT SPACE */}
        <div className="hidden md:block col-span-1" />

        {/* TEXT CONTENT */}
        <div className="col-span-6 md:col-span-5">

          <p className="text-2xl md:text-4xl leading-[1.8] 
            font-light text-[#555555]">

            We create spaces that go beyond 
            <span className="text-[#A88969] font-medium"> architecture </span>
            and become a part of your story.

            <motion.img
  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=500&q=85"
  alt="Modern interior"

  initial={{
    width: "calc(var(--capsule-width) / 3)",
    opacity: 0.7
  }}

  whileInView={{
    width: "var(--capsule-width)",
    opacity: 1
  }}

  viewport={{ once: true }}

  transition={{
    duration: 1.5,
    ease: [0.22, 1, 0.36, 1]
  }}

  className="inline-block h-12 md:h-16
    object-cover rounded-full align-middle
    [--capsule-width:6rem] md:[--capsule-width:9rem]"
/>

            With a passion for
            <span className="text-[#A88969] font-medium"> timeless design </span>
            and thoughtful details, we bring your dream homes to life.

            <motion.img
  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=85"
  alt="Luxury living space"

  initial={{
    width: "calc(var(--capsule-width) / 3)",
    opacity: 0.7
  }}

  whileInView={{
    width: "var(--capsule-width)",
    opacity: 1
  }}

  viewport={{ once: true }}

  transition={{
    duration: 1.5,
    delay: 0.9,
    ease: [0.22, 1, 0.36, 1]
  }}

  className="inline-block h-12 md:h-16
    object-cover rounded-full align-middle
    [--capsule-width:6rem] md:[--capsule-width:9rem]"
/>

            From finding the perfect property to creating 
            <span className="text-[#A88969] font-medium"> exceptional living experiences, </span>
            we make every space feel like home.

          </p>

        </div>
      </div>


      {/* PROPERTY IMAGE SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* CARD 1 */}
        <div className="group overflow-hidden rounded-3xl h-[350px] relative">

  <img
    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
    alt="Modern luxury house"
    className="w-full h-full object-cover transition-transform
      duration-700 group-hover:scale-105"
  />

  {/* DARK OVERLAY */}
  <div className="absolute inset-0 bg-gradient-to-t
    from-black/40 to-transparent" />

  {/* GLASSMORPHISM CARD */}
  <div className="absolute bottom-5 left-5 right-5
    p-5 rounded-2xl
    bg-white/[0.12] backdrop-blur-md
    border border-white/25
    shadow-lg shadow-black/10
    transition-all duration-500
    group-hover:bg-white/[0.18]">

    <h3 className="text-white text-2xl font-light tracking-wide">
      Modern Residences
    </h3>

    <p className="text-white/70 text-xs tracking-[0.2em] mt-2 uppercase">
      Designed for Living
    </p>

  </div>

</div>


        {/* CARD 2 */}
        <div className="group overflow-hidden rounded-3xl h-[350px] relative">

  <img
    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
    alt="Luxury architectural space"
    className="w-full h-full object-cover transition-transform
      duration-700 group-hover:scale-105"
  />

  {/* DARK OVERLAY */}
  <div className="absolute inset-0 bg-gradient-to-t
    from-black/40 to-transparent" />

  {/* GLASSMORPHISM CARD */}
  <div className="absolute bottom-5 left-5 right-5
    p-5 rounded-2xl
    bg-white/[0.12] backdrop-blur-md
    border border-white/25
    shadow-lg shadow-black/10
    transition-all duration-500
    group-hover:bg-white/[0.18]">

    <h3 className="text-white text-2xl font-light tracking-wide">
      Thoughtful Spaces
    </h3>

    <p className="text-white/70 text-xs tracking-[0.2em] mt-2 uppercase">
      Crafted with Purpose
    </p>

  </div>

</div>


        {/* CARD 3 */}
        <div className="group overflow-hidden rounded-3xl h-[350px] relative">

  <img
    src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85"
    alt="Elegant home interior"
    className="w-full h-full object-cover transition-transform
      duration-700 group-hover:scale-105"
  />

  {/* DARK OVERLAY */}
  <div className="absolute inset-0 bg-gradient-to-t
    from-black/40 to-transparent" />

  {/* GLASSMORPHISM CARD */}
  <div className="absolute bottom-5 left-5 right-5
    p-5 rounded-2xl
    bg-white/[0.12] backdrop-blur-md
    border border-white/25
    shadow-lg shadow-black/10
    transition-all duration-500
    group-hover:bg-white/[0.18]">

    <h3 className="text-white text-2xl font-light tracking-wide">
      Elegant Living
    </h3>

    <p className="text-white/70 text-xs tracking-[0.2em] mt-2 uppercase">
      A Touch of Timeless Luxury
    </p>

  </div>

</div>

      </div>


      {/* BOTTOM NOTE */}
      <div className="flex justify-between items-center mt-12 
        text-[#777777] text-xs tracking-[0.2em] uppercase">
        <p>Elvora Spaces</p>
        <p>Designed for Living.</p>
      </div>

      {/* Floating circle */}
      

<a href="#catalog" className="absolute right-10 bottom-30"> 
  <motion.div
      animate={{ y: [0, -15, 0] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="w-32 h-32 md:w-40 md:h-40
        rounded-full bg-[#777777] 
        flex items-center justify-center 
        text-center shadow-lg"
    >
      <p className="text-sm font-medium text-[#DDF4FF]">
        For detailed catalog
        <br />
        click here 
      </p>
    </motion.div>

</a>
    
  


    </div>
  )
}

export default About
