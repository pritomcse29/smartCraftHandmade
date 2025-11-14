import React from 'react';

// The data array for the chips
const handcraft = [
    {
        name: "Paper Quilling Art"
    },
    {
        name: "Origami Paper Crafts"
    },
    {
        name: "Handmade Greeting Cards"
    },
    {
        name: "Macramé Wall Hanging"
    },
    {
        name: "Crochet Keychains"
    },
    {
        name: "Clay or Dough Modeling"
    },
    {
        name: "Embroidery Hoop Art"
    },
    {
        name: "Beaded Jewelry (Bracelet/Necklace)"
    },
    {
        name: "Hand-painted Terracotta Pots"
    },
    {
        name: "Tie-Dye Fabric Craft"
    },
    {
        name: "Jute Craft (Bags, Coasters)"
    },
    {
        name: "Candle Making (Decorative/Fragrance)"
    },
];

const PeopleAreLooking = () => {
    return (
        <div className="container mx-auto p-4">
            {/* Header matching the image style */}
            <h2 className="text-3xl font-semibold mb-6 text-black">
                People are also looking for
            </h2>

            {/* Container for the chips */}
            {/* - The image shows items wrapping across multiple lines, not a fixed grid.
              - `flex flex-wrap` is the best approach for this free-flowing layout.
              - `gap-3` (or similar) handles spacing between items.
            */}
            <div className='flex flex-wrap gap-3'>

                {/* Map over the handcraft array to create the chips */}
                {handcraft.map((item, index) => (
                    // The chip styling is a light background, rounded corners, and padding.
                    <div
                        key={index}
                        className='
                            px-4 py-2 
                            bg-yellow-50/70  /* Light, slightly yellow background color to match the image */
                            text-gray-800 
                            rounded-lg 
                            text-sm 
                            shadow-sm
                            cursor-pointer
                            hover:bg-yellow-100/80
                            transition-colors
                            whitespace-nowrap /* Ensure text stays on one line */
                        '
                    >
                        {item.name}
                    </div>
                ))}

            </div>
        </div>
    );
};

export default PeopleAreLooking;