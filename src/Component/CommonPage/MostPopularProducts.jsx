import React, { useRef } from "react";
import craft1 from "../../assets/carousel_image/27135.jpg";
import craft2 from "../../assets/carousel_image/1.jpg";
import craft3 from "../../assets/carousel_image/2.jpg";
import craft4 from "../../assets/carousel_image/3.jpg";
import craft5 from "../../assets/carousel_image/4.jpg";
import craft6 from "../../assets/carousel_image/5.jpg";
import craft7 from "../../assets/carousel_image/6.jpg";

const products = [
  {
    name: "Craft Supplies / Office Supplies",
    image: craft1,
    originalPrice: 40,
    discountedPrice: 25,
    rating: 4,
    reviews: 12,
  },
  {
    name: "Blacksmithing / Forging (Lohaar Kaaj)",
    image: craft2,
    originalPrice: 60,
    discountedPrice: 45,
    rating: 5,
    reviews: 8,
  },
  {
    name: "Crafting / Needlework (Shilpo O Shutor Kaaj)",
    image: craft3,
    originalPrice: 50,
    discountedPrice: 35,
    rating: 4,
    reviews: 15,
  },
  {
    name: "Pottery / Ceramics (Maatir Kaaj)",
    image: craft4,
    originalPrice: 55,
    discountedPrice: 40,
    rating: 4,
    reviews: 10,
  },
  {
    name: "Craft Supplies / Stationary (Shilpo Upokoron)",
    image: craft5,
    originalPrice: 45,
    discountedPrice: 30,
    rating: 3,
    reviews: 6,
  },
  {
    name: "Kids' Craft / Art (Shishuder Shilpo)",
    image: craft6,
    originalPrice: 35,
    discountedPrice: 20,
    rating: 5,
    reviews: 9,
  },
  {
    name: "Various Crafts (Illustration Grid)",
    image: craft7,
    originalPrice: 65,
    discountedPrice: 50,
    rating: 4,
    reviews: 7,
  },
];

// ⭐ Helper function for rating stars
const renderStars = (rating) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <svg
        key={i}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill={i <= rating ? "gold" : "lightgray"}
        className="w-4 h-4"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.948a1 1 0 00.95.69h4.148c.969 0 1.371 1.24.588 1.81l-3.357 2.44a1 1 0 00-.364 1.118l1.286 3.948c.3.921-.755 1.688-1.54 1.118l-3.357-2.44a1 1 0 00-1.176 0l-3.357 2.44c-.784.57-1.84-.197-1.54-1.118l1.286-3.948a1 1 0 00-.364-1.118L2.077 9.375c-.783-.57-.38-1.81.588-1.81h4.148a1 1 0 00.95-.69l1.286-3.948z" />
      </svg>
    );
  }
  return stars;
};

const MostPopularProducts = () => {
  const scrollRef = useRef(null);

  // Scroll Left
  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -800, behavior: "smooth" });
  };

  // Scroll Right
  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 800, behavior: "smooth" });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-semibold text-gray-800">Most popular products</h2>

        <div className="flex items-center space-x-2">
          <button className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded shadow-md transition duration-300">
            View All
          </button>

          <button
            onClick={scrollLeft}
            className="w-10 h-10 border border-gray-300 text-gray-600 rounded flex items-center justify-center hover:bg-gray-100 transition duration-150"
          >
            &lt;
          </button>
          <button
            onClick={scrollRight}
            className="w-10 h-10 border border-gray-300 text-gray-600 rounded flex items-center justify-center hover:bg-gray-100 transition duration-150"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* Product Scroll Section */}
      <div
        ref={scrollRef}
        className="flex space-x-6 overflow-x-auto scroll-smooth no-scrollbar pb-4"
      >
        {products.map((product, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-64 bg-white p-4 rounded-lg shadow hover:shadow-lg transition duration-300"
          >
            {/* Product Image */}
            <div className="w-full h-52 overflow-hidden rounded-md mb-3">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <h5 className="text-lg font-semibold text-gray-800 mb-2">
              {product.name}
            </h5>

            {/* Rating */}
            <div className="flex items-center justify-center mb-2">
              {renderStars(product.rating)}
              <span className="ml-1 text-sm text-gray-500">
                ({product.reviews})
              </span>
            </div>

            {/* Price */}
            <div className="flex justify-center items-center space-x-2">
              <span className="text-xl font-bold text-gray-800">
                ${product.discountedPrice.toFixed(2)}
              </span>
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
              <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                {Math.round(
                  ((product.originalPrice - product.discountedPrice) /
                    product.originalPrice) *
                    100
                )}
                % OFF
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MostPopularProducts;
