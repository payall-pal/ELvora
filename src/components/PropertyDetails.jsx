import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Navbar from "./navbar";
import {properties} from "../components/properties"

const PropertyDetails = () => {
  const { id } = useParams();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#DBEAFE]">
        <div className="text-center">
          <h1 className="text-4xl font-semibold text-[#111827]">
            Property Not Found
          </h1>
          <Link
            to="/"
            className="inline-block mt-6 underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#DBEAFE] text-[#111827]">

      <Navbar theme="light" />

      {/* PAGE CONTENT */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-10">

        {/* BREADCRUMB */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/#catalog"
            className="text-sm text-gray-600 hover:text-black transition"
          >
            ← Back to Catalog
          </Link>

          <span className="text-xs tracking-[0.25em] text-gray-500">
            ELVORA SPACES / PROPERTY
          </span>
        </div>

        {/* HERO SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6"
        >

          {/* PROPERTY IMAGE */}
          <div className="relative h-[350px] md:h-[480px] lg:h-[570px] rounded-[28px] overflow-hidden group">
            <img
              src={property.image}
              alt={property.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute top-6 left-6">
              <span className="bg-white/90 backdrop-blur-md px-5 py-2 rounded-full text-xs tracking-widest">
                {property.category}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-sm tracking-widest opacity-80">
                PROPERTY COLLECTION
              </p>
              <p className="text-5xl font-light mt-2">
                {property.number}
              </p>
            </div>
          </div>

          {/* PROPERTY INFORMATION */}
          <div className="bg-white rounded-[28px] p-8 md:p-10 flex flex-col justify-between">

            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs tracking-[0.2em] text-gray-400">
                  PROPERTY OVERVIEW
                </span>

                <span className="text-sm text-gray-400">
                  #{property.number}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl xl:text-6xl font-medium tracking-tight mt-12 leading-[1.1]">
                {property.name}
              </h1>

              <p className="text-gray-500 text-base md:text-lg leading-relaxed mt-6 max-w-md">
                {property.description}
              </p>

              <div className="mt-12 border-t border-gray-100 pt-8">
                <p className="text-xs tracking-[0.2em] text-gray-400 mb-4">
                  PROPERTY CATEGORY
                </p>

                <p className="text-2xl font-medium">
                  {property.category}
                </p>
              </div>
            </div>

            <a
              href="/#contact"
              className="mt-12 flex items-center justify-between bg-[#111827] text-white px-7 py-5 rounded-2xl hover:bg-gray-700 transition duration-300"
            >
              <span className="text-sm tracking-wide">
                Enquire About This Property
              </span>

              <span className="text-xl">↗</span>
            </a>

          </div>
        </motion.section>

        {/* DETAILS DASHBOARD */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6"
        >

          {/* LEFT INTRO CARD */}
          <div className="bg-[#111827] text-white rounded-[28px] p-8 md:p-10 min-h-[280px] flex flex-col justify-between">
            <p className="text-xs tracking-[0.2em] text-gray-400">
              ELVORA SPACES
            </p>

            <div>
              <h2 className="text-3xl md:text-4xl font-light leading-tight">
                Find a space.
                <br />
                Build your future.
              </h2>

              <p className="text-gray-400 mt-4 text-sm leading-relaxed max-w-sm">
                Explore spaces designed to support your next step.
              </p>
            </div>
          </div>

          {/* RIGHT DETAILS CARD */}
          <div className="bg-white rounded-[28px] p-8 md:p-10">
            <div className="flex justify-between items-center border-b border-gray-100 pb-6">
              <h2 className="text-xl font-medium">
                Property Details
              </h2>

              <span className="text-xs tracking-widest text-gray-400">
                INFORMATION
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">

              <div>
                <p className="text-xs text-gray-400 tracking-widest">
                  PROPERTY NAME
                </p>
                <p className="text-lg font-medium mt-2">
                  {property.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 tracking-widest">
                  CATEGORY
                </p>
                <p className="text-lg font-medium mt-2">
                  {property.category}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 tracking-widest">
                  PROPERTY ID
                </p>
                <p className="text-lg font-medium mt-2">
                  ELV-{property.number}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 tracking-widest">
                  COLLECTION
                </p>
                <p className="text-lg font-medium mt-2">
                  Elvora Spaces
                </p>
              </div>

            </div>
          </div>

        </motion.section>

        {/* FOOTER */}
        <footer className="flex flex-col sm:flex-row justify-between gap-4 mt-12 py-8 border-t border-[#111827]/10">
          <p className="text-sm text-gray-500">
            © 2027 Elvora Spaces. All rights reserved.
          </p>

          <Link
            to="/#catalog"
            className="text-sm text-[#111827] hover:underline"
          >
            Explore More Properties ↗
          </Link>
        </footer>

      </div>
    </main>
  );
};

export default PropertyDetails;