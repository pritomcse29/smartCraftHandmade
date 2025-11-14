import React from 'react';





const featureData = [
    {
        iconPath: "M8 17.5a2.5 2.5 0 0 1 4.292-1.897l.808-.539m0 0a2.5 2.5 0 0 0 4.292-1.897M17 19H7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1ZM9 15v-4h6v4", // Shipping truck/Delivery
        title: "Free delivery",
        description: "Lorem ipsum dolor sit amet, consectetur adipi elit."
    },
    {
        iconPath: "M12 21c-4.418 0-8-3.582-8-8 0-.81.122-1.58.34-2.296l.823-2.617c.563-1.787 2.126-3.045 3.937-3.087C10.612 4.965 11.516 5 12 5c2.477 0 4.707.828 6.556 2.186l.542.406m-2.198 9.53a4 4 0 1 1-5.656-5.656m2.828 2.828a2 2 0 1 1-2.828-2.828", // Lock/Secure
        title: "100% secure payment",
        description: "Lorem ipsum dolor sit amet, consectetur adipi elit."
    },
    {
        iconPath: "M10 21v-9m3-4H7.5a2.5 2.5 0 1 1 0-5c1.5 0 2.875 1.25 3.875 2.5M14 21v-9m-9 0h14v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8ZM4 8h16a1 1 0 0 1 1 1v3H3V9a1 1 0 0 1 1-1Zm12.155-5c-3 0-5.5 5-5.5 5h5.5a2.5 2.5 0 0 0 0-5Z", // Shield/Guarantee
        title: "Quality guarantee",
        description: "Lorem ipsum dolor sit amet, consectetur adipi elit."
    },
    {
        iconPath: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-.464-5.182-1.414-1.414 4.242-4.242 1.414 1.414-4.242 4.242ZM12 7h.01", // Checkmark/Savings
        title: "guaranteed savings",
        description: "Lorem ipsum dolor sit amet, consectetur adipi elit."
    },
    {
        iconPath: "M12 21v-9m-9 0h14v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8ZM4 8h16a1 1 0 0 1 1 1v3H3V9a1 1 0 0 1 1-1Zm12.155-5c-3 0-5.5 5-5.5 5h5.5a2.5 2.5 0 0 0 0-5Z", // Gift
        title: "Daily offers",
        description: "Lorem ipsum dolor sit amet, consectetur adipi elit."
    },
];

// Replaced the original component with the new one
const FreeDeliverySection = () => {
    return (
        <div className='container mx-auto py-12 px-4'>
            {/* Flex container to arrange cards horizontally.
                `gap-6` provides spacing between them.
                `lg:flex-row` ensures horizontal stacking on larger screens.
            */}
            <div className="flex flex-wrap lg:flex-row justify-center gap-6">
                
                {featureData.map((feature, index) => (
                    // Card container styles:
                    // `w-full lg:w-1/5` for proper width and responsiveness (5 items, so 1/5 width on large screens)
                    // `bg-white`, `border`, `rounded-lg`, `shadow-sm` for white background and subtle borders/shadow.
                    <div 
                        key={index}
                        className='
                            flex-shrink-0 w-full lg:w-1/5 p-6 
                            bg-white border border-gray-200 rounded-lg shadow-sm 
                            hover:shadow-md transition-shadow duration-300
                            max-w-xs lg:max-w-none
                        '
                    >
                        {/* Icon using SVG. The icon path is for demonstration/placeholder */}
                        <svg 
                            className='w-7 h-7 mb-4 text-gray-500' 
                            aria-hidden="true" 
                            xmlns="http://www.w3.org/2000/svg" 
                            fill="none" 
                            viewBox="0 0 24 24"
                        >
                            <path 
                                stroke="currentColor" 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth="2" 
                                d={feature.iconPath} 
                            />
                        </svg>

                        {/* Title - Bold and slightly larger text */}
                        <h3 className='mb-2 text-lg font-bold text-gray-900'>
                            {feature.title}
                        </h3>

                        {/* Description - Smaller, softer text */}
                        <p className='text-sm text-gray-500'>
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FreeDeliverySection;