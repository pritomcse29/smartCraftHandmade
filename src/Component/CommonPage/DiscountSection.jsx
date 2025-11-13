import React from 'react';
// Apnar dewa image imports
import carft1 from "../../assets/carousel_image/27135.jpg";
import craft2 from "../../assets/carousel_image/1.jpg";
import craft3 from "../../assets/carousel_image/2.jpg";

const DiscountSection = () => {
    // Background Image styling
    const largeBannerStyle = {
        backgroundImage: `url(${carft1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };

    // Small Banner 1 styling
    const smallBannerStyle1 = {
        backgroundImage: `url(${craft2})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };

    // Small Banner 2 styling
    const smallBannerStyle2 = {
        backgroundImage: `url(${craft3})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };

    return (
        <div className='container mx-auto px-4 py-8'>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Exclusive Offers</h3>
            
            {/* Grid Layout: 2 Columns, Gap 4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 1. Large Banner (Left Side: Spans 2 rows) */}
                <div 
                    className="row-span-2 p-8 h-96 md:h-full flex flex-col justify-end rounded-lg shadow-lg overflow-hidden"
                    style={largeBannerStyle}
                >
                    <div className="bg-black bg-opacity-40 p-4 rounded-md text-white backdrop-blur-sm">
                        <p className="text-lg font-semibold">Limited Time Offer!</p>
                        <h2 className="text-4xl font-extrabold mb-2">Flat 40% OFF</h2>
                        <p className="text-sm">On All Handmade Accessories</p>
                        <a href="#" className="mt-3 inline-block text-sm font-medium text-white underline hover:text-green-300 transition duration-300">
                            Shop Now &rarr;
                        </a>
                    </div>
                </div>

                {/* 2. Small Banner (Top Right) */}
                <div 
                    className="p-6 h-48 flex flex-col justify-center rounded-lg shadow-lg overflow-hidden"
                    style={smallBannerStyle1}
                >
                    <div className="bg-white bg-opacity-70 p-3 rounded-md text-gray-800">
                        <p className="text-sm font-semibold">New Arrivals</p>
                        <h4 className="text-2xl font-bold">Free Shipping</h4>
                        <a href="#" className="mt-1 inline-block text-sm font-medium text-green-600 hover:text-green-800 transition duration-300">
                            Explore Collection &rarr;
                        </a>
                    </div>
                </div>

                {/* 3. Small Banner (Bottom Right) */}
                <div 
                    className="p-6 h-48 flex flex-col justify-center rounded-lg shadow-lg overflow-hidden"
                    style={smallBannerStyle2}
                >
                     <div className="bg-black bg-opacity-50 p-3 rounded-md text-white">
                        <p className="text-sm font-semibold text-yellow-300">Mega Deal</p>
                        <h4 className="text-2xl font-bold">Buy 2 Get 1 Free</h4>
                        <a href="#" className="mt-1 inline-block text-sm font-medium text-white underline hover:text-yellow-400 transition duration-300">
                            View Offer &rarr;
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DiscountSection;