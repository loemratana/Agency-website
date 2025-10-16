import React from 'react'
import Web from '../assets/layers.png'
import Seo from '../assets/search-engine.png'
import Design from '../assets/user-experience.png'
const Service = () => {
    //company logo array
    const logos = [
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      alt: "Google Logo",
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      alt: "Microsoft Logo",
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      alt: "Netflix Logo",
    },
    {
      src: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      alt: "Apple Logo",
    }
  ];
//   sevice card array
    const ServiceCards =[
        {
            id:1,title:"Web Design", description:"We create visually appealing and user-friendly web designs that enhance user experience and drive engagement.", icon:Web
        },
        {   
            id:2,title:"Web Development", description:"Our team of skilled developers build robust and scalable web applications using the latest technologies and frameworks.", icon:Design     
            
        },
        {
            id:3,title:"SEO Optimization", description:"We optimize websites to improve their search engine rankings and increase organic traffic through proven SEO strategies.", icon:Seo
        }
        
    ] 
  return (

    <div className='max-w-7xl mx-auto py-12 sm:px-6 px-4 sm:py-16 sm:px-6 lg:px-8  lg:py-20' id='services'>
        <div className=' text-center  my-8'>
            <h2 className='text-4xl font-semibold mb-2'>
                Our Client
            </h2>
            <p className=' text-gray-600 md:w-2/4 mx-auto'>
                we are providing web design and development services. We create responsive and user-friendly websites that help businesses establish a strong online presence. Our team of experienced designers and developers work closely with clients to understand their requirements and deliver customized solutions that meet their needs.
            </p>
            {/* company logo */}
            <div className='my-16 px-6 sm:px-12 flex flex-wrap justify-between items-center gap-8 sm:gap-12 max-w-7xl mx-auto'>
                
                {logos.map((logo, index) => (
                    <div 
                    key={index}
                    className="relative flex items-center justify-center transform transition-transform duration-300 hover:scale-110">
                    <img
                        src={logo.src}
                        alt={logo.alt}
                         className="h-16 w-16 sm:h-20 sm:w-20 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                    />
                    </div>
                ))}
                     
            </div>

            {/* service card  */}
            <div>
                <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12 text-gray-800">
                    Our Services
                </h2>

                
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                {
                    ServiceCards.map((card) =>(
                        <div 
                        key={card.id}
                        className='border border-gray-200 rounded-lg p-6 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300'>
                        <img src={card.icon} 
                        alt={card.title} 
                        className='className="h-16 w-16 mb-4 object-contain mx-auto sm:mx-0'/>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {card.title}
                        </h3>
                        <p className="text-gray-600 text-base">
                         {card.description}
                        </p>
                        <button className="mt-4 text-blue-500 hover:text-blue-600 font-medium text-sm">
                        Learn More
                        </button>
                        </div>
                    ) )
                }
            </div>
        </div>
        
        
    </div>
  )
}

export default Service