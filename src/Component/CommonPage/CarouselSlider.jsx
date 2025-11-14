import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react'; // Removed to fix import error

// NOTE: Since the relative imports (../../assets/...) are not accessible in this environment,
// I have replaced them with generic placeholder images and added placeholder prices
// to maintain the visual style of the requested design.
const slidesData = [
  {
    img: "https://placehold.co/1600x900/E8E8E8/333333?text=Premium+Handmade+Crafts",
    price: "$320",
    title: "PREMIUM HANDMADE CRAFTS",
    desc: "Discover the finest handcrafted products made with love and precision by expert artisans.",
    btn: "Explore",
  },
  {
    img: "https://placehold.co/1600x900/F0F0F0/555555?text=New+Wooden+Collection",
    price: "$480",
    title: "NEW WOODEN COLLECTION",
    desc: "Beautiful wood art pieces for your home décor, featuring unique grains and finishes.",
    btn: "Shop Now",
  },
  {
    img: "https://placehold.co/1600x900/D9D9D9/222222?text=Unique+Gift+Items",
    price: "$115",
    title: "UNIQUE GIFT ITEMS",
    desc: "Perfect handcrafted gifts for your loved ones, tailored for any special occasion.",
    btn: "See More",
  },
  {
    img: "https://placehold.co/1600x900/D0D0D0/111111?text=Exclusive+Artwork",
    price: "$750",
    title: "EXCLUSIVE ARTWORK",
    desc: "Experience authentic traditional handmade artwork with deep cultural roots.",
    btn: "Order Now",
  },
  {
    img: "https://placehold.co/1600x900/C0C0C0/000000?text=Handcrafted+Accessories",
    price: "$85",
    title: "HANDCRAFTED ACCESSORIES",
    desc: "Stylish and elegant handmade fashion accessories for a unique personal touch.",
    btn: "Buy Now",
  },
];

const CarouselSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = slidesData.length;

  // Navigation functions
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Define the accent color used for the button border and dots
  const accentColor = 'border-amber-700/80 text-amber-900'; 

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-8 font-inter">
      <div id="modern-carousel" className="relative w-full max-w-7xl mx-auto rounded-xl shadow-2xl overflow-hidden">
        
        {/* Carousel Inner Container */}
        <div className="relative h-96 sm:h-[500px] lg:h-[600px]">

          {slidesData.map((slide, index) => (
            <div
              key={index}
              // Use opacity and z-index for smooth crossfade transition
              className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              
              {/* IMAGE */}
              <img
                src={slide.img}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                    // Fallback in case placeholder image fails to load
                    e.target.onerror = null;
                    e.target.src="https://placehold.co/1600x900/E8E8E8/333333?text=Image+Unavailable";
                }}
              />

              {/* OVERLAY CARD - Styled for the specific design */}
              <div 
                className="absolute top-1/2 left-4 sm:left-10 lg:left-20 
                           -translate-y-1/2 max-w-sm sm:max-w-md lg:max-w-lg 
                           p-6 sm:p-10 lg:p-14 
                           bg-white/90 shadow-2xl rounded-lg"
              >
                
                {/* Price */}
                <p className="text-lg font-light tracking-wide mb-2 text-gray-500">
                  {slide.price}
                </p>

                {/* Title - Bold, capitalized */}
                <h2 className="mb-4 text-3xl sm:text-4xl font-extrabold tracking-tight leading-snug uppercase text-gray-800">
                  {slide.title}
                </h2>

                {/* Description */}
                <p className="text-base sm:text-lg mb-8 text-gray-600 font-light">
                  {slide.desc}
                </p>

                {/* Button - Khaki/Gold outline, no background fill */}
                <button
                  onClick={() => console.log(slide.btn)}
                  className={`inline-flex items-center justify-center 
                              box-border border-2 ${accentColor} 
                              hover:bg-amber-50 transition duration-200
                              font-medium tracking-wider uppercase 
                              rounded-none text-sm px-6 py-3`}
                >
                  {slide.btn}
                </button>
              </div>
            </div>
          ))}

        </div>

        {/* INDICATORS (Dots) */}
        <div className="absolute z-20 flex -translate-x-1/2 bottom-6 left-1/2 space-x-3">
          {slidesData.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ease-in-out ${
                index === currentSlide ? 'bg-amber-700 scale-125' : 'bg-white/70 hover:bg-white'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>

        {/* CONTROLS (Prev/Next) */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute top-0 left-0 z-20 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
          aria-label="Previous Slide"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/30 group-hover:bg-black/50 transition duration-300 text-white">
            {/* Inline SVG for ChevronLeft */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                <path d="m15 18-6-6 6-6"/>
            </svg>
          </span>
        </button>

        <button
          type="button"
          onClick={nextSlide}
          className="absolute top-0 right-0 z-20 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
          aria-label="Next Slide"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/30 group-hover:bg-black/50 transition duration-300 text-white">
            {/* Inline SVG for ChevronRight */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                <path d="m9 18 6-6-6-6"/>
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
};

export default CarouselSlider;