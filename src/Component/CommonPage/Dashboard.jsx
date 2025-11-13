import React from "react";
import BurgerMenu from "./BurgerMenu";
import SidebarFlowbite from "./SidebarFlowbite";
import CarouselSlider from "./CarouselSlider";
import { FaRegUserCircle } from "react-icons/fa";
import { CiSaveDown2 } from "react-icons/ci";
import CategorySection from "./CategorySection";
import BestSellingProduct from "./BestSellingProduct";
import DiscountSection from "./DiscountSection";
import Featuredproducts from "./Featuredproducts";
import GetDiscount from "./GetDiscount";
import MostPopularProducts from "./MostPopularProducts";
import JustArrived from "./JustArrived";


const Dashboard = () => {
  return (
    <div className="bg-white min-h-[70px]">
      <div className="navbar bg-white shadow-md px-6 py-2">
        {/* Navbar Start */}
        <div className="navbar-start flex items-center gap-3">
          <h1 className="text-2xl font-bold text-green-700">SmartCraft</h1>

          {/* Dropdown Menu */}
          <SidebarFlowbite/>
         {/* <BurgerMenu/> */}
        </div>
        {/* Navbar Start End */}

        {/* Navbar Center */}
        <div className="navbar-center">
          {/* Search + Category Box */}
          <div className="flex items-center bg-gray-50 rounded-full px-3 py-1.5 shadow-sm gap-2 border border-green-700">
            {/* Category Select */}
            <select className="select select-bordered select-sm bg-gray-50 border-none focus:outline-none text-green-700">
              <option disabled selected className="text-green-700">
                All Category
              </option>
              <option>Handmade</option>
              <option>Decor</option>
              <option>Jewelry</option>
              <option>Clothing</option>
              <option>Craft Supplies</option>
            </select>

            {/* Search Input */}
            <input
              type="text"
              placeholder="Search for more than 20,000 products"
              className="input input-sm bg-white border border-green-700 focus:outline-none rounded-full px-4 w-72 text-black"
            />

            {/* Search Icon */}
            <button className="btn btn-circle btn-sm bg-white border border-green-700 hover:bg-gray-100">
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
          <div className="navbar bg-white ">
 
  <div className="flex-none">
    <ul className="menu menu-horizontal px-6 text-green-700">
      <li><a>Home</a></li>
      <li>
        <details>
          <summary>Pages</summary>
          <ul className="bg-black text-green-700 rounded-t-none p-10 border-green-700">
            <li><a>ABOUT US</a></li>
            <li><a>SHOP</a></li>
               <li><a>SINGLE PRODUCT</a></li>
            <li><a>CART</a></li>
               <li><a>CHECKOUT</a></li>
            <li><a>BLOG</a></li>
               <li><a>SINGLE POST</a></li>
            <li><a>CONTACT</a></li>
               <li><a>THANK YOU</a></li>
            <li><a>MY ACCOUNT</a></li>   <li><a>ABOUT US</a></li>
            <li><a>404 ERROR</a></li>
          </ul>
        </details>
      </li>
    </ul>
  </div>
</div>
        </div>
        {/* Navbar Center End */}

        {/* Navbar End */}
        <div className="navbar-end flex gap-3">
          <button className="btn btn-ghost btn-circle text-green-700 hover:bg-gray-100">
            <FaRegUserCircle className="h-5 w-5"/>
        
         
           
          </button>

           <button className="btn btn-ghost btn-circle  text-green-700 hover:bg-gray-100 ">
            
            <CiSaveDown2 className="h-5 w-5"/>
           
          </button>

          <button className="btn btn-ghost btn-circle text-green-700 hover:bg-gray-100">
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
        {/* Navbar End End */}
      </div>
      <CarouselSlider/>
      <CategorySection/>
      <BestSellingProduct/>
      <DiscountSection/>
      <Featuredproducts/>
      <GetDiscount/>
      <MostPopularProducts/>
      <JustArrived/>
    </div>



  );
};

export default Dashboard;
