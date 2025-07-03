import { useEffect, useState } from 'react';
import { MdOutlineEditCalendar } from "react-icons/md";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch('/blogsData.json')
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 xl:px-0 pt-16 pb-24">
      {/* Page Heading */}
      <div className="text-center mb-14">
        <h2 className='text-center text-[1.7rem] md:text-[2.1rem] xl:text-[2.5rem] font-extrabold text-mainText'>
          Blogs
        </h2>
        <p className='text-center font-normal text-mainText mt-4 mb-8 max-w-2xl mx-auto'>
          Let’s explore some basic concept that will make you a good developer
        </p>
      </div>

      {/* Blog List */}
      <div className="space-y-8 font-manrope">
        {blogs.map((blog, index) => (
          <div key={index} className="bg-white p-6 md:p-8 rounded-2xl shadow border border-mainText/10" >
            <h3 className="text-xl sm:text-2xl font-bold text-mainText mb-4">
              {blog.question}
            </h3>
            <hr className="border border-dashed border-mainText/15 mb-4" />


            <div className="mb-4">
              <span className="font-semibold text-brand">Answer:</span>
              <p className="mt-1 text-mainText/80 text-base font-medium sm:text-lg leading-relaxed">
                {blog.answer}
              </p>
            </div>
            <hr className="border border-dashed border-mainText/15 mb-4" />

            <div className="flex items-center gap-2 text-mainText/70">
              <MdOutlineEditCalendar size={20} className="text-lg font-bold text-mainText" />
              <span>Added at {blog.added_on}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blogs;
