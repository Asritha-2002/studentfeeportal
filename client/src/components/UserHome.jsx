import React, { useRef,useEffect } from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/heroImg.png";
import leftImg from '../assets/leftImg.png';
import rightImg from '../assets/rightImg.png'
import { Link } from "react-router-dom";
import { FaUsers, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const UserHome = () => {
  const data = JSON.parse(localStorage.getItem("user"));
  const featuresRef = useRef(null);

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: "smooth" });
  };
const navigate = useNavigate();
   useEffect(() => {
      const storedCredentials = localStorage.getItem('credentials');
  
      if (!storedCredentials) {
        // If no credentials, redirect to login
        navigate('/login');
      }
    }, [navigate]);
  return (
    <>
      {/* HERO SECTION */}
      <div className="relative w-full overflow-hidden">
        <img
          src={heroImg}
          alt="Hero"
          className="w-full h-[320px] sm:h-[420px] md:h-[500px] lg:h-[460px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 animate-fadeInUp">
          <h1 className="text-white font-bold drop-shadow-xl text-xl sm:text-3xl md:text-5xl lg:text-4xl mb-6 tracking-wide">
            Welcome to Fee Portal{" "}
            <span className=" sm:text-4xl md:text-6xl lg:text-5xl bg-gradient-to-r  from-[#8B5E3C] to-gray-800 bg-clip-text text-transparent font-semibold">
              {data.name}
            </span>
          </h1>

          <div>
           <Link to='/dashboard'> <button
              className="bg-gray-900 text-white text-sm sm:text-base md:text-lg font-semibold 
                                px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl shadow-lg 
                                hover:scale-105 hover:bg-gray-900/50 transition-all duration-300 mr-2"
            >
              Manage your Fee
            </button></Link>

            <button
              className="bg-gray-900 text-white text-sm sm:text-base md:text-lg font-semibold 
                                px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl shadow-lg 
                                hover:scale-105 hover:bg-gray-900/50 transition-all duration-300"
              onClick={scrollToFeatures}
            >
              View More
            </button>
          </div>
        </div>
      </div>

      {/* INTRO SECTIONS */}
      <section ref={featuresRef} className="py-20 bg-gray-50 space-y-24">

        {/* UNIQUE HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center"
        >
         Simplifying Student Fee Management
        </motion.h2>

        {/* SECTION 1 - Image Left, Text Right */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 md:px-20"
        >
          <img
            src={leftImg}
            alt="Student Portal"
            className=" rounded-2xl shadow-lg"
            loading="lazy"
            height={300} width={300}
          />
          <div className="md:w-1/2 text-center md:text-left">
           <h3 className="text-2xl font-bold mb-4 text-gray-800 flex items-center justify-center md:justify-start gap-2">
  Centralized Access for Every Student 
  <FaUsers className="text-[#8B5E3C] text-3xl" />
</h3>

            <p className="text-gray-600 leading-relaxed text-justify">
              The Fee Portal provides a secure and intuitive platform where
              students can view, track, and manage their fee details anytime.
              Our goal is to make financial management seamless and
              stress-free — giving you more time to focus on your academics.
            </p>
          </div>
        </motion.div>

        {/* SECTION 2 - Image Right, Text Left */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row-reverse items-center justify-center gap-10 px-6 md:px-20"
        >
          <img
            src={rightImg}
            alt="Secure Payment"
            className=" rounded-2xl shadow-lg"
            loading="lazy"
            height={300} width={300}
          />
          <div className="md:w-1/2 text-center md:text-left">
           <h3 className="text-2xl font-bold mb-4 text-gray-800 flex items-center justify-center md:justify-start gap-3">
   <FaLock className="text-[#8B5E3C] text-3xl" />
  Safe & Transparent Transactions
 
</h3>

            <p className="text-gray-600 leading-relaxed text-justify">
              All payments are encrypted and stored securely. Students can
              generate digital receipts and administrators can monitor records
              in real-time — ensuring complete transparency and trust.
            </p>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default UserHome;
