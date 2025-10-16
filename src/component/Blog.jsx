import React from 'react'

const Blog = () => {

  const bloges = [
    {
      id: 1,title:"The unseen of spending three years at Pixelgrade",image:"https://cdn.pixabay.com/photo/2022/03/26/01/35/seo-7092106_960_720.png"
    },
    {
      id: 2,title:"The unseen of spending three years at Pixelgrade",image:"https://cdn.pixabay.com/photo/2022/03/26/02/11/seo-7092128_960_720.png"
    },
    { 
      id: 3,title:"The unseen of spending three years at Pixelgrade",image:"https://cdn.pixabay.com/photo/2022/03/26/01/45/seo-7092114_960_720.png"
    }
  ]
  return (
    <div className="px-4 lg:px-14 max-w-7xl mx-auto my-12" id="blog">
  {/* Header Section */}
  <div className="text-center mb-16">
    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-green-400 mb-6   ">
      The Unseen of Spending Three Years at Pixelgrade
    </h2>
    <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
      By Admin | 21st June 2023 | 0 Comments
    </p>
  </div>

  {/* Blog Grid */}
  <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
    {bloges.map((blog) => (
      <article
        key={blog.id}
        className="group relative mx-auto cursor-pointer transform transition-all duration-300 hover:scale-[1.02]"
      >
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-3xl shadow-xl bg-white dark:bg-gray-800">
          <img
            src={blog.image}
            alt={blog.title}
            loading="lazy"
            className="
              w-full h-64 md:h-72 lg:h-80
              object-cover object-center
              rounded-3xl
              transition-all duration-500 ease-out
              group-hover:-translate-y-2 group-hover:scale-105
              group-hover:brightness-110 group-hover:contrast-[1.1]
              bg-gradient-to-r from-gray-100 via-white to-gray-100
              animate-pulse
              [&:not([src])]:animate-pulse
              [&[src]]:bg-transparent [&[src]]:animate-none
              dark:from-gray-800 dark:via-gray-900 dark:to-gray-800
              dark:brightness-90
            "
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-indigo-600 dark:text-indigo-400 text-sm font-semibold rounded-full shadow-lg">
              {blog.category || "Tech"}
            </span>
          </div>
          
          {/* Quick Stats */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white/90 text-sm font-medium flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
              </svg>
              {blog.readTime || "5 min"}
            </span>
            <span className="text-white/90 text-sm font-medium">
              {blog.views || "1.2k"} views
            </span>
          </div>
        </div>

        {/* Content Card */}
        <div className="relative  bg-white dark:bg-gray-800 shadow-2xl rounded-3xl p-6 mt-12 -mb-8 mx-4 transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 ease-out">
          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
            {blog.title}
          </h3>
          
          {/* Excerpt */}
          <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-6 leading-relaxed">
            {blog.excerpt || "Discover insights and stories..."}
          </p>
          
          {/* Read More Button */}
          <button className="
            w-full flex items-center justify-center gap-2 px-6 py-3
            bg-gradient-to-r from-indigo-500 to-purple-600
            text-white font-semibold rounded-xl shadow-lg
            hover:from-indigo-600 hover:to-purple-700
            hover:shadow-xl transform hover:-translate-y-1
            transition-all duration-300 ease-out
            group-hover:scale-[1.02]
            active:scale-95
          ">
            <span>Read More</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          
          {/* Decorative border */}
          <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-indigo-200/50 dark:group-hover:border-indigo-800/50 transition-colors duration-300"></div>
        </div>
      </article>
    ))}
  </div>
</div>
  )
}

export default Blog