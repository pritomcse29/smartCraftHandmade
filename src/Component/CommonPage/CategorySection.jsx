import React, { useRef } from "react";
import carft1 from "../../assets/carousel_image/27135.jpg";
import craft2 from "../../assets/carousel_image/1.jpg";
import craft3 from "../../assets/carousel_image/2.jpg";
import craft4 from "../../assets/carousel_image/3.jpg";
import craft5 from "../../assets/carousel_image/4.jpg";
import craft6 from "../../assets/carousel_image/5.jpg";
import craft7 from "../../assets/carousel_image/6.jpg";

const categories = [
  { name: "Craft Supplies / Office Supplies", image: carft1 },
  { name: "Blacksmithing / Forging (Lohaar Kaaj)", image: craft2 },
  { name: "Crafting / Needlework (Shilpo O Shutor Kaaj)", image: craft3 },
  { name: "Pottery / Ceramics (Maatir Kaaj)", image: craft4 },
  { name: "Craft Supplies / Stationary (Shilpo Upokoron)", image: craft5 },
  { name: "Kids' Craft / Art (Shishuder Shilpo)", image: craft6 },
  { name: "Various Crafts (Illustration Grid)", image: craft7 },
];

const CategorySection = () => {
  const scrollRef = useRef(null);

  // 👇 Left scroll function
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -600, // কতদূর scroll করবে (4 item প্রায়)
        behavior: "smooth",
      });
    }
  };

  // 👇 Right scroll function
  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 600,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-semibold text-gray-800">Category</h2>

        <div className="flex items-center space-x-2">
          <button className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded shadow-md transition duration-300">
            View All
          </button>

          {/* Slider Buttons */}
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

      {/* Category List */}
      <div
        ref={scrollRef}
        className="flex space-x-6 overflow-x-auto scroll-smooth py-2 no-scrollbar"
      >
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex-shrink-0 text-center cursor-pointer hover:opacity-90 transition duration-300"
            style={{ width: "200px" }}
          >
            {/* Circular Image */}
            <div className="w-36 h-36 mx-auto rounded-full overflow-hidden mb-2 border border-gray-200 shadow-md">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-lg font-medium text-gray-700">{category.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
