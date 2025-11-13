import React from 'react';
// Apnar dewa image imports
import carft1 from "../../assets/carousel_image/27135.jpg"; // Used as product image 1
import craft2 from "../../assets/carousel_image/1.jpg"; // Used as product image 2
import craft3 from "../../assets/carousel_image/2.jpg"; // Used as product image 3
import craft4 from "../../assets/carousel_image/3.jpg"; // Used as product image 4
// craft5, craft6, craft7 gulo ekhon use kora holo na, kintu product list-e add kora jete pare.

// Test Product Data (Second Image er structure follow kora holo)
const bestSellingProducts = [
    {
        name: "Art & Craft Activities", // Product 1 (using carft1 - 27135.jpg)
        image: carft1,
        originalPrice: 79.00,
        discountedPrice: 59.00,
        rating: 4.5,
        reviews: 222
    },
    {
        name: "Washi Tapes & Cutters Set", // Product 2 (using craft2 - 1.jpg)
        image: craft2,
        originalPrice: 49.00,
        discountedPrice: 40.00,
        rating: 4.8,
        reviews: 41
    },
    {
        name: "Blacksmith Hammer & Tools", // Product 3 (using craft3 - 2.jpg)
        image: craft3,
        originalPrice: 140.00,
        discountedPrice: 120.00,
        rating: 4.2,
        reviews: 32
    },
    {
        name: "Yarn & Needlework Kit", // Product 4 (using craft4 - 3.jpg)
        image: craft4,
        originalPrice: 28.00,
        discountedPrice: 18.00,
        rating: 5.0,
        reviews: 222
    },
    {
        name: "Art & Craft Activities", // Product 1 (using carft1 - 27135.jpg)
        image: carft1,
        originalPrice: 79.00,
        discountedPrice: 59.00,
        rating: 4.5,
        reviews: 222
    },
    {
        name: "Washi Tapes & Cutters Set", // Product 2 (using craft2 - 1.jpg)
        image: craft2,
        originalPrice: 49.00,
        discountedPrice: 40.00,
        rating: 4.8,
        reviews: 41
    },
    {
        name: "Blacksmith Hammer & Tools", // Product 3 (using craft3 - 2.jpg)
        image: craft3,
        originalPrice: 140.00,
        discountedPrice: 120.00,
        rating: 4.2,
        reviews: 32
    },
    {
        name: "Yarn & Needlework Kit", // Product 4 (using craft4 - 3.jpg)
        image: craft4,
        originalPrice: 28.00,
        discountedPrice: 18.00,
        rating: 5.0,
        reviews: 222
    },
    {
        name: "Art & Craft Activities", // Product 1 (using carft1 - 27135.jpg)
        image: carft1,
        originalPrice: 79.00,
        discountedPrice: 59.00,
        rating: 4.5,
        reviews: 222
    },
    {
        name: "Washi Tapes & Cutters Set", // Product 2 (using craft2 - 1.jpg)
        image: craft2,
        originalPrice: 49.00,
        discountedPrice: 40.00,
        rating: 4.8,
        reviews: 41
    },
  
];

// Re-using the component name from your initial request
const BestSellingProduct = () => {

    // Tailwind CSS function for rendering stars based on rating
    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const stars = [];
        for (let i = 0; i < 5; i++) {
            const isFilled = i < fullStars;
            stars.push(
                <svg
                    key={i}
                    className={`w-4 h-4 ${isFilled ? 'text-yellow-500' : 'text-gray-300'}`}
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 22 20"
                >
                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 .808 9.388l3.64 3.547-1.023 5.051C3.882 18.773 5.253 17.51 6.81 16.626L11 18.88l4.19-2.254c1.557.883 2.928 2.146 3.731 1.771l-1.023-5.051 3.64-3.547Z"/>
                </svg>
            );
        }
        return stars;
    };

    return (
        <div className='container mx-auto px-4 py-8'>
            {/* Header: "Best selling products" and "View All" button */}
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-semibold text-gray-800">Best selling products</h2>

                <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded shadow-md transition duration-300">
                    View All
                </button>
            </div>

            {/* Product Grid (4 Columns) - Second image-er moto */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {bestSellingProducts.map((product, index) => (
                    <div key={index} className="flex flex-col items-center text-center p-4">
                        {/* Product Image */}
                        <a href="#" className="mb-4 w-full">
                            {/* Second image-e kichu product er background box chilo (jemon Whole Grain Oatmeal) */}
                            <div className="w-full aspect-square flex items-center justify-center bg-white rounded-lg overflow-hidden">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="object-cover w-full h-full"
                                />
                            </div>
                        </a>
                        
                        {/* Product Name */}
                        <a href="#">
                            <h5 className="text-lg font-medium text-gray-800 mb-2">
                                {product.name}
                            </h5>
                        </a>

                        {/* Rating and Reviews */}
                        <div className="flex items-center justify-center space-x-1 mb-2">
                            <div className="flex">
                                {renderStars(product.rating)}
                            </div>
                            <span className="text-sm text-gray-500">({product.reviews})</span>
                        </div>

                        {/* Price and Discount */}
                        <div className="flex items-center justify-center space-x-2">
                            {/* Discounted Price (Bold) */}
                            <span className="text-xl font-bold text-gray-800">
                                ${product.discountedPrice.toFixed(2)}
                            </span>
                            
                            {/* Original Price (Strikethrough) */}
                            <span className="text-sm text-gray-500 line-through">
                                ${product.originalPrice.toFixed(2)}
                            </span>
                            
                            {/* Discount Tag (Yellow/Orange - Second image er moto) */}
                            <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                                {Math.round(((product.originalPrice - product.discountedPrice) / product.originalPrice) * 100)}% OFF
                            </span>
                        </div>
                    </div>
                ))}
            </div>
         

            
        </div>
    );
};

export default BestSellingProduct;