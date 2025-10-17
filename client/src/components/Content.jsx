import React , {useRef} from "react";
import heroImg from "../assets/heroImg.png";
import { FaUserGraduate, FaMoneyCheckAlt, FaFileInvoice } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Content = () => {
    const featuresRef = useRef(null);
    const scrollToFeatures = () => {
        featuresRef.current?.scrollIntoView({ behavior: "smooth" });
    };
const navigate=useNavigate();
 const goToContact = () => {
    navigate('/contactus'); // <-- navigate to ContactUs page
  };
    return (
        <>
        {/* 🌄 Hero Section */}
        <div className="relative w-full overflow-hidden">
            {/* Background Image */}
            <img
                src={heroImg}
                alt="Hero"
                className="w-full h-[320px] sm:h-[420px] md:h-[500px] lg:h-[460px] object-cover"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

            {/* Hero Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 animate-fadeInUp">
                <h1 className="text-white font-bold drop-shadow-xl
                            text-xl sm:text-3xl md:text-5xl lg:text-4xl mb-6 tracking-wide">
                Empowering Students with Smart Fee Management 
                </h1>

                <button className="bg-blue-600  text-white 
                                text-sm sm:text-base md:text-lg font-semibold 
                                px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl shadow-lg 
                                hover:scale-105 hover:bg-blue-400/50 transition-all duration-300"
                                onClick={scrollToFeatures}>
                View More
                </button>
            </div>
        </div>

        {/* 🌐 Features Section */}
        <section className="relative py-10 bg-gradient-to-b from-gray-50 to-white overflow-hidden"  ref={featuresRef}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12 animate-fadeIn">
            How Our Portal Works
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-8 md:px-16 max-w-7xl mx-auto">
            {/* Card Template */}
            {[
                {
                icon: <FaUserGraduate className="text-blue-600 text-5xl mb-4 mx-auto" />,
                title: "Create Your Account",
                desc: "Register in minutes and access your personalized student dashboard.",
                },
                {
                icon: <FaMoneyCheckAlt className="text-blue-600 text-5xl mb-4 mx-auto" />,
                title: "Track Payments",
                desc: "Monitor all your past and pending payments in one organized dashboard.",
                },
                {
                icon: <FaFileInvoice className="text-blue-600 text-5xl mb-4 mx-auto" />,
                title: "Instant Payslip",
                desc: "Once payment is complete, instantly generate and download your payslip.",
                },
            ].map((card, index) => (
                <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl 
                            transition-all duration-500 border border-gray-100 
                            hover:border-blue-500/40 hover:bg-gradient-to-b from-white to-blue-50 
                            perspective-1000"
                >
                {/* Light effect overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-100/0 via-blue-100/10 to-blue-100/0 opacity-0 
                                group-hover:opacity-100 blur-xl transition duration-500"></div>

                {/* 3D Inner Content */}
                <div className="transform-style-preserve-3d transition-transform duration-500 group-hover:[transform:rotateX(10deg)_translateZ(30px)]">
                    {card.icon}
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{card.title}</h3>
                    <p className="text-gray-600 mb-2">{card.desc}</p>
                    
                    {/* <FaArrowRight className="text-blue-500 text-2xl mx-auto animate-bounceRight" /> */}
                </div>
                
                </div>
                
            ))}
            </div>

            {/* Floating gradient shapes for 3D feel */}
            <div className="absolute top-0 left-0 w-48 h-48 bg-blue-200 rounded-full blur-3xl opacity-50 animate-float"></div>
            <div className="absolute bottom-0 right-0 w-56 h-56 bg-indigo-300 rounded-full blur-3xl opacity-40 animate-floatReverse"></div>
        </section>

        {/* 📞 Contact Section */}
        <section className="relative py-16 bg-gradient-to-b from-white to-gray-100">
            <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-center gap-2 ">
                <div className="md:w-1/2">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                        Any Doubts? We're Here to Help!
                    </h2>
                    <p className="text-gray-600 text-lg sm:text-xl">
                        Contact our support team for any questions related to fee payments, account management, or portal usage.
                    </p>
                </div>
                <div className="md:w-1/3 flex justify-center ">
                    <button className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white 
                                       text-lg sm:text-xl font-semibold px-8 py-4 rounded-full
                                       shadow-lg hover:scale-105 hover:shadow-indigo-400/50 
                                       transition-all duration-300"
                                         onClick={goToContact}>
                        Contact Us
                    </button>
                </div>
            </div>
        </section>

        {/* 🔮 Custom Animations */}
        <style>
            {`
            @keyframes fadeInUp {
                0% { opacity: 0; transform: translateY(40px); }
                100% { opacity: 1; transform: translateY(0); }
            }
            .animate-fadeInUp {
                animation: fadeInUp 1.2s ease-out;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            .animate-fadeIn {
                animation: fadeIn 1.5s ease-in;
            }
            @keyframes bounceRight {
                0%, 100% { transform: translateX(0); }
                50% { transform: translateX(10px); }
            }
            .animate-bounceRight {
                animation: bounceRight 1.2s ease-in-out infinite;
            }
            @keyframes float {
                0% { transform: translateY(0); }
                50% { transform: translateY(-20px); }
                100% { transform: translateY(0); }
            }
            @keyframes floatReverse {
                0% { transform: translateY(0); }
                50% { transform: translateY(20px); }
                100% { transform: translateY(0); }
            }
            .animate-float {
                animation: float 6s ease-in-out infinite;
            }
            .animate-floatReverse {
                animation: floatReverse 6s ease-in-out infinite;
            }
            `}
        </style>
        </>
    );
};

export default Content;
