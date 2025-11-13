import React, { useState } from "react";

const BurgerMenu = () => {
  // Sidebar toggle state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="bg-white min-h-[70px] relative">
      {/* NAVBAR */}
      <div className="navbar bg-white shadow-md px-6 py-2 fixed top-0 left-0 right-0 z-50">
        <div className="navbar-start flex items-center gap-3">
          <h1 className="text-2xl font-bold text-green-700">SmartCraft</h1>

          {/* Hamburger Menu */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="btn btn-ghost btn-circle"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Center Search Box */}
        <div className="navbar-center">
          <div className="flex items-center bg-gray-50 rounded-full px-3 py-1.5 shadow-sm gap-2 border border-gray-200">
            <select className="select select-bordered select-sm bg-gray-50 border-none focus:outline-none text-gray-600">
              <option disabled selected>
                All Category
              </option>
              <option>Handmade</option>
              <option>Decor</option>
              <option>Jewelry</option>
              <option>Clothing</option>
              <option>Craft Supplies</option>
            </select>
            <input
              type="text"
              placeholder="Search for more than 20,000 products"
              className="input input-sm bg-white border border-gray-200 focus:outline-none rounded-full px-4 w-72"
            />
            <button className="btn btn-circle btn-sm bg-white border border-gray-200 hover:bg-gray-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Icons */}
        <div className="navbar-end flex gap-3">
          <button className="btn btn-ghost btn-circle hover:bg-gray-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          <button className="btn btn-ghost btn-circle hover:bg-gray-100">
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              <span className="badge badge-xs badge-primary indicator-item"></span>
            </div>
          </button>
        </div>
      </div>

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-40 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-green-700">Menu</h2>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="btn btn-ghost btn-sm"
          >
            ✕
          </button>
        </div>

        {/* Sidebar Menu */}
        <ul className="menu p-4 text-gray-700">
          <li><a>🏠 Homepage</a></li>
          <li><a>📁 Portfolio</a></li>
          <li><a>ℹ️ About</a></li>
          <li><a>🛍️ Shop</a></li>
          <li><a>📞 Contact</a></li>
        </ul>
      </div>

      {/* BACKDROP (click to close) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default BurgerMenu;
