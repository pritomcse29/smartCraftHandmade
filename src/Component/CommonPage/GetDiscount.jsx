import React from "react";
import discount from "../../assets/carousel_image/discount2.jpg";

const GetDiscount = () => {
  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat py-16"
      style={{
        backgroundImage: `url(${discount})`,
      }}
    >
      {/* Overlay (optional light/dark filter) */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content Section */}
      <div className="relative container mx-auto px-6 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Left Side: Text */}
          <div className="text-center md:text-left space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-green-300">
              Get 25% Discount on your first purchase
            </h2>
            <p className="text-gray-200 text-lg">
              Just Sign Up & Register now to become a member and enjoy exclusive offers.
            </p>
          </div>

          {/* Right Side: Form */}
          <div className="bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-md max-w-md mx-auto">
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
              />
              <input
                type="password"
                placeholder="Enter your password"
                className="input input-bordered w-full"
              />
              <button
                type="submit"
                className="btn bg-green-600 hover:bg-green-700 text-white w-full"
              >
                Sign Up & Get Discount
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetDiscount;
