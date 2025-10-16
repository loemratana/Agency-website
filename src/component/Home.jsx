import React from 'react'
import { Carousel } from "flowbite-react";
import Banner from "../assets/banner.png"
import Bbanner from "../assets/3dbanner.png"
const Home = () => {
  return (
        <div className='bg-neutralSilver' id='home'>
            <div className='px-4 lg:px-14 max-w-screen-2xl mx-auto min-h-screen h-screen'>
              <Carousel className='max-auto w-full' onSlideChange={(index) => console.log("onSlideChange()", index)}>
               { /* Slide 1 */}
                <div className="my-8 md:my-18 px-6 md:px-20 py-8 flex flex-col md:flex-row-reverse h-full items-center justify-between gap-8">
                  <div className="md:w-1/2 flex justify-center p-6">
                    <img
                      src={Bbanner}
                      alt="Agency Project"
                      className="w-full h-auto max-h-[300px] object-contain md:object-fit rounded-2xl "
                    />
                  </div>
                  <div className="md:w-[45%] flex flex-col justify-center items-start mb-10">
                    <h1 className="text-3xl md:text-5xl font-semibold leading-snug">
                      Lessons and Insights
                      <span className="text-green-500"><br />From 8 Years</span>
                    </h1>
                    <p className="text-base md:text-lg text-gray-600 mt-6 md:w-3/4">
                      We are a team of designers and developers that create high-quality websites and applications for clients around the world.
                    </p>
                    <button className="mt-4 px-4 mb:px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                      Learn More
                    </button>
                  </div>
                </div>

                
                {/* Slide 2 */}
              <div className="my-10 md:my-18 px-6 md:px-20 py-8 flex flex-col md:flex-row-reverse h-full items-center justify-between gap-8">
                <div className="md:w-1/2 flex justify-center p-6">
                  <img
                    src={Bbanner}
                    alt="Team Collaboration"
                    className="w-full h-auto max-h-[300px] object-contain md:object-fit rounded-2xl "
                  />
                </div>
                <div className="md:w-[45%] flex flex-col justify-center items-start mb-10">
                  <h1 className="text-2xl md:text-5xl font-semibold leading-snug">
                    Collaborative Creativity
                    <span className="text-blue-500"><br />Driving Success</span>
                  </h1>
                  <p className="text-base md:text-lg text-gray-600 mt-6 md:w-3/4">
                    Our team thrives on collaboration, combining diverse skills to deliver innovative solutions tailored to your needs.
                  </p>
                  <button className="mt-4 px-4 md:px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                    See Our Work
                  </button>
                </div>
              </div>

              {/* Slide 3 */}
              <div className="my-16 md:my-24 px-6 md:px-20 py-12 flex flex-col h-full items-center justify-center gap-8">
                <h1 className="text-3xl md:text-5xl font-semibold text-center">
                  Global Impact
                  <span className="text-purple-500"><br />Transforming Ideas</span>
                </h1>
                <p className="text-base md:text-lg text-gray-600 mt-6 text-center md:w-2/3">
                  From startups to enterprises, we transform ideas into reality with cutting-edge technology and creative design.
                </p>
                <button className="mt-8 px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition">
                  Get in Touch
                </button>
              </div>

                
            </Carousel>

            </div>
        </div>
  )
}

export default Home