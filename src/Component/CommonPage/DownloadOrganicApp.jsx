import React from 'react';
import image1 from '../../assets/carousel_image/banner-onlineapp.png';
import image2 from '../../assets/carousel_image/img-app-store.png';
import image3 from '../../assets/carousel_image/img-google-play.png';

const DownloadOrganicApp = () => {
    return (
        <div className="container mx-auto py-8 px-4">

            {/* FIXED BACKGROUND SECTION */}
            <section className="bg-yellow-400 w-full rounded-xl">

                <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 
                    lg:py-16 lg:grid-cols-12">

                    <div className="mr-auto place-self-center lg:col-span-7">
                        <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none 
                            md:text-5xl xl:text-6xl text-black ">
                            Download Organic App
                        </h1>

                        <p className="max-w-2xl mb-6 font-light text-gray-600 lg:mb-8 
                            md:text-lg lg:text-xl">
                            Online Orders made easy, fast and reliable
                        </p>

                        <a href="#" className="inline-flex items-center justify-center px-5 py-3 
                            mr-3 text-base font-medium text-center text-white rounded-lg 
                            bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300">
                            
                            <img src={image2} alt="app store"/>
                        </a>

                        <a href="#" className="inline-flex items-center justify-center px-5 py-3 
                            text-base font-medium text-center text-gray-900 border border-gray-300 
                            rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100">
                            
                            <img src={image3} alt="google play"/>
                        </a>
                    </div>

                    <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
                        <img src={image1} alt="mockup" />
                    </div>
                </div>
            </section>

        </div>
    );
};

export default DownloadOrganicApp;
