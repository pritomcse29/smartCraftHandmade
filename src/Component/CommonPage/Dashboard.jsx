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
import OurRecentBlog from "./OurRecentBlog";
import DownloadOrganicApp from "./DownloadOrganicApp";
import PeopleAreLooking from "./PeopleAreLooking";
import PromotionalSection from "./PromotionalSection";
import FreeDeliverySection from "./FreeDeliverySection";
import Footer from "./Footer";


const Dashboard = () => {
  return (
    <div className="bg-white min-h-[70px]">
      <div className="navbar bg-white shadow-md px-4 py-3 flex flex-wrap items-center justify-between">

  {/* LEFT — LOGO + BURGER */}
  <div className="flex items-center gap-3 w-full md:w-auto">
    <h1 className="text-2xl font-bold text-green-700">SmartCraft</h1>

    {/* Burger only on mobile */}
    <div className="md:hidden">
      <SidebarFlowbite />
    </div>
  </div>

  {/* CENTER — SEARCH BAR (Always stays centered on Desktop) */}
  <div className="w-full md:w-auto flex justify-center order-3 md:order-none mt-3 md:mt-0">
    <div className="flex items-center bg-gray-50 rounded-full px-3 py-1.5 shadow-sm gap-2 border border-green-700 w-full max-w-xl">
      
      {/* Hidden on mobile */}
      <select className="select select-sm bg-gray-50 border-none text-green-700 hidden md:block">
        <option disabled selected>All Category</option>
        <option>Handmade</option>
        <option>Decor</option>
        <option>Jewelry</option>
      </select>

      <input
        type="text"
        placeholder="Search for more than 20,000"
        className="input input-sm bg-white border border-green-700 rounded-full px-4 w-full"
      />

      <button className="btn btn-circle btn-sm bg-white border border-green-700 hover:bg-gray-100">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
    </div>
  </div>

  {/* RIGHT — MENU + ICONS */}
  <div className="flex items-center gap-5 w-full md:w-auto justify-end mt-3 md:mt-0">

    {/* Desktop menu only */}
    <ul className="menu menu-horizontal px-1 text-green-700 hidden md:flex">
      <li><a>Home</a></li>

      <li>
        <details>
          <summary>Pages</summary>
          <ul className="bg-gray-100 text-green-700 p-5 rounded">
            <li><a>ABOUT US</a></li>
            <li><a>SHOP</a></li>
            <li><a>SINGLE PRODUCT</a></li>
            <li><a>CART</a></li>
            <li><a>CHECKOUT</a></li>
          </ul>
        </details>
      </li>
    </ul>

    {/* Icons */}
    <button className="btn btn-ghost btn-circle text-green-700"><FaRegUserCircle className="h-5 w-5" /></button>
    <button className="btn btn-ghost btn-circle text-green-700"><CiSaveDown2 className="h-5 w-5" /></button>
    
    <button className="btn btn-ghost btn-circle text-green-700">
      <div className="indicator">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
          viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>

        <span className="badge badge-xs badge-primary indicator-item"></span>
      </div>
    </button>
  </div>

</div>

      <CarouselSlider/>
    <div className="my-10">
        <CategorySection/>
    </div>
      <BestSellingProduct/>

      <div className="my-10">
       <DiscountSection/>
    </div>
      
      <Featuredproducts/>

      <div className="my-10">
        <GetDiscount/>
    </div>
     <div className="mb-10">
         <MostPopularProducts/>
    </div>
     
      
        <JustArrived/>
        <OurRecentBlog/>
        <DownloadOrganicApp/>
    <PeopleAreLooking/>
    <PromotionalSection/>
    <FreeDeliverySection/>
    <hr/>
    <Footer/>
      
    </div>



  );
};

export default Dashboard;
