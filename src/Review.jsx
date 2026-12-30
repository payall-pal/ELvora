
import { motion } from "motion/react";
import Navbar from "./components/navbar";

const reviews = [
  {
    number: "01",
    name: "Aarav Mehta",
    role: "Business Owner",
    title: "Exceptional Experience",
    review:
      "Elvora Spaces made finding the right commercial property incredibly easy. Their team understood our requirements and presented some excellent options.",
    rating: 5,
  },
  {
    number: "02",
    name: "Priya Sharma",
    role: "Entrepreneur",
    title: "Professional Approach",
    review:
      "The entire process was transparent and well managed. From property selection to documentation, everything was handled professionally.",
    rating: 5,
  },
  {
    number: "03",
    name: "Rohan Kapoor",
    role: "Company Director",
    title: "Smooth Transactions",
    review:
      "What stood out was their attention to detail and consistent communication. They made a complicated property search feel straightforward.",
    rating: 5,
  },
  {
    number: "04",
    name: "Ananya Verma",
    role: "Retail Business Owner",
    title: "Great Property Selection",
    review:
      "We found a location that perfectly suited our business requirements. The property recommendations were relevant and thoughtfully selected.",
    rating: 5,
  },
  {
    number: "05",
    name: "Kabir Malhotra",
    role: "Investor",
    title: "Reliable Partnership",
    review:
      "A dependable team with a clear understanding of commercial real estate. The experience was efficient, transparent and reassuring.",
    rating: 5,
  },
];

const Review = () => {
  return (
    <main className="relative min-h-screen w-full
      bg-[#DBEAFE] text-[#111827]">

      {/* NAVBAR */}

      <Navbar theme="light" />


      {/* REVIEWS SECTION */}

      <section className="min-h-screen pt-32
        pb-16 px-6 md:px-10 lg:px-14">

        {/* SECTION HEADING */}

        <div className="flex justify-between items-end
          mb-12 md:mb-16">

          <div>

            <p className="text-xs tracking-[0.3em]
              text-[#777777] mb-5">
              ELVORA SPACES / TESTIMONIALS
            </p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="text-5xl md:text-7xl
                font-semibold tracking-tight"
            >
              Client
              <br />
              <span className="text-[#777777]">
                Stories.
              </span>
            </motion.h1>

          </div>

          <p className="hidden md:block text-sm
            text-gray-500 max-w-xs leading-6">
            Real experiences. Trusted partnerships.
            Discover what our clients say about
            working with Elvora Spaces.
          </p>

        </div>


        {/* MAIN TWO COLUMN LAYOUT */}

        <div className="grid grid-cols-1
          lg:grid-cols-5 gap-10 lg:gap-14">


          {/* LEFT IMAGE */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="lg:col-span-2 relative
              h-[420px] md:h-[550px] lg:h-full
              min-h-[500px] overflow-hidden
              rounded-[28px] group"
          >

            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=90"
              alt="Modern commercial architecture"
              className="absolute inset-0 w-full h-full
                object-cover transition-transform
                duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0
              bg-gradient-to-t from-black/70
              via-black/10 to-transparent" />


            {/* IMAGE TOP LABEL */}

            <div className="absolute top-7 left-7">

              <p className="text-white/70 text-xs
                tracking-[0.3em]">
                TRUSTED BY BUSINESSES
              </p>

            </div>


            {/* IMAGE BOTTOM TEXT */}

            <div className="absolute bottom-8
              left-7 right-7 text-white">

              <h2 className="text-3xl md:text-4xl
                font-semibold leading-tight">
                Building trust.
                <br />
                Creating possibilities.
              </h2>

              <p className="text-sm text-white/70
                mt-4 tracking-wide">
                Every space has a story.
                Here's what our clients have to say.
              </p>

            </div>

          </motion.div>


          {/* RIGHT REVIEW BLOCKS */}

          <div className="lg:col-span-3 flex flex-col">

            {reviews.map((review, index) => (

              <motion.div
                key={review.number}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex gap-4 md:gap-6
                  py-6 md:py-7
                  border-b border-[#777777]/40
                  cursor-default"
              >

                {/* REVIEW ICON */}

                <div className="shrink-0">

                  <div className="h-11 w-11 md:h-12
                    md:w-12 rounded-full
                    bg-[#111827] text-white
                    flex items-center justify-center
                    transition-transform duration-300
                    group-hover:scale-110">

                    <span className="text-lg">✦</span>

                  </div>

                </div>


                {/* REVIEW CONTENT */}

                <div className="flex-1 min-w-0">

                  {/* TITLE AND NUMBER */}

                  <div className="flex items-start
                    justify-between gap-3">

                    <div>

                      <h3 className="text-lg md:text-xl
                        font-semibold tracking-tight
                        group-hover:translate-x-1
                        transition-transform duration-300">
                        {review.title}
                      </h3>

                      <p className="text-xs text-gray-500
                        mt-1 tracking-wide">
                        {review.name} / {review.role}
                      </p>

                    </div>

                    <span className="text-xs
                      text-[#777777] tracking-widest">
                      {review.number}
                    </span>

                  </div>


                  {/* STAR RATING */}

                  <div className="flex gap-1
                    text-sm text-[#777777] mt-3">

                    {Array.from(
                      { length: review.rating },
                      (_, i) => (
                        <span key={i}>★</span>
                      )
                    )}

                  </div>


                  {/* REVIEW DESCRIPTION */}

                  <p className="text-xs md:text-sm
                    text-gray-600 leading-6
                    mt-2 max-w-xl">
                    {review.review}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

    </main>
  );
};

export default Review;
