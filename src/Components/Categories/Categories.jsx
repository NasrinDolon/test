import React from 'react'
import Container from '../Layouts/Container'
import Slider from "react-slick";

const Categories = () => {
    const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 2,
  };
  return (
  
   <section className=''>
        <Container>
        <div>
            <div className='flex items-center gap-x-4'>
                <div className='w-5 h-10 bg-[#DB4444] rounded-sm'></div>
                <p className='font-pop font-semibold text-base leading-5 text-[#DB4444]'>Categories</p>
            </div>
            <h3 className='font-int font-semibold text-[36px] leading-12 tracking-[36] pt-5 pb-15'>Browse By Category</h3>
           
           
            
<div className="slider-container mb-[122px]">
      <Slider {...settings}>
        
                <div>
                   <div className='flex flex-col items-center w-[170px] py-[25px] f border-1 border-black/30 rounded-sm hover:bg-[#DB4444] transition duration-300 hover:border-[#DB4444] hover:text-white '>
<svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_12046_430)">
<path d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25.6666 7H31.1354" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 44.0052V44.0305" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<line x1="15.1666" y1="39.8333" x2="40.8333" y2="39.8333" stroke="black" stroke-width="2"/>
</g>
<defs>
<clipPath id="clip0_12046_430">
<rect width="56" height="56" fill="white"/>
</clipPath>
</defs>
                    </svg>
                    <p>Phone</p>
                   </div>
                </div>
                <div>
                   <div className='flex flex-col items-center w-[170px] py-[25px] f border-1 border-black/30 rounded-sm hover:bg-[#DB4444] transition duration-300 hover:border-[#DB4444] hover:text-white '>
                     <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_12046_430)">
<path d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25.6666 7H31.1354" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 44.0052V44.0305" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<line x1="15.1666" y1="39.8333" x2="40.8333" y2="39.8333" stroke="black" stroke-width="2"/>
</g>
<defs>
<clipPath id="clip0_12046_430">
<rect width="56" height="56" fill="white"/>
</clipPath>
</defs>
                    </svg>
                    <p>Phone</p>
                   </div>
                </div>
                <div>
                   <div className='flex flex-col items-center w-[170px] py-[25px] f border-1 border-black/30 rounded-sm hover:bg-[#DB4444] transition duration-300 hover:border-[#DB4444] hover:text-white '>
                     <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_12046_430)">
<path d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25.6666 7H31.1354" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 44.0052V44.0305" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<line x1="15.1666" y1="39.8333" x2="40.8333" y2="39.8333" stroke="black" stroke-width="2"/>
</g>
<defs>
<clipPath id="clip0_12046_430">
<rect width="56" height="56" fill="white"/>
</clipPath>
</defs>
                    </svg>
                    <p>Phone</p>
                   </div>
                </div>
                <div>
                   <div className='flex flex-col items-center w-[170px] py-[25px] f border-1 border-black/30 rounded-sm hover:bg-[#DB4444] transition duration-300 hover:border-[#DB4444] hover:text-white '>
                     <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_12046_430)">
<path d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25.6666 7H31.1354" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 44.0052V44.0305" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<line x1="15.1666" y1="39.8333" x2="40.8333" y2="39.8333" stroke="black" stroke-width="2"/>
</g>
<defs>
<clipPath id="clip0_12046_430">
<rect width="56" height="56" fill="white"/>
</clipPath>
</defs>
                    </svg>
                    <p>Phone</p>
                   </div>
                </div>
                <div>
                   <div className='flex flex-col items-center w-[170px] py-[25px] f border-1 border-black/30 rounded-sm hover:bg-[#DB4444] transition duration-300 hover:border-[#DB4444] hover:text-white '>
                     <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_12046_430)">
<path d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25.6666 7H31.1354" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 44.0052V44.0305" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<line x1="15.1666" y1="39.8333" x2="40.8333" y2="39.8333" stroke="black" stroke-width="2"/>
</g>
<defs>
<clipPath id="clip0_12046_430">
<rect width="56" height="56" fill="white"/>
</clipPath>
</defs>
                    </svg>
                    <p>Phone</p>
                   </div>
                </div>
                <div>
                   <div className='flex flex-col items-center w-[170px] py-[25px] f border-1 border-black/30 rounded-sm hover:bg-[#DB4444] transition duration-300 hover:border-[#DB4444] hover:text-white '>
                     <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_12046_430)">
<path d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25.6666 7H31.1354" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 44.0052V44.0305" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<line x1="15.1666" y1="39.8333" x2="40.8333" y2="39.8333" stroke="black" stroke-width="2"/>
</g>
<defs>
<clipPath id="clip0_12046_430">
<rect width="56" height="56" fill="white"/>
</clipPath>
</defs>
                    </svg>
                    <p>Phone</p>
                   </div>
                </div>
                <div>
                   <div className='flex flex-col items-center w-[170px] py-[25px] f border-1 border-black/30 rounded-sm hover:bg-[#DB4444] transition duration-300 hover:border-[#DB4444] hover:text-white '>
                     <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_12046_430)">
<path d="M38.9375 6.125H17.0625C15.5523 6.125 14.3281 7.34922 14.3281 8.85938V47.1406C14.3281 48.6508 15.5523 49.875 17.0625 49.875H38.9375C40.4477 49.875 41.6719 48.6508 41.6719 47.1406V8.85938C41.6719 7.34922 40.4477 6.125 38.9375 6.125Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M25.6666 7H31.1354" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 44.0052V44.0305" stroke="black" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<line x1="15.1666" y1="39.8333" x2="40.8333" y2="39.8333" stroke="black" stroke-width="2"/>
</g>
<defs>
<clipPath id="clip0_12046_430">
<rect width="56" height="56" fill="white"/>
</clipPath>
</defs>
                    </svg>
                    <p>Phone</p>
                   </div>
                </div>
                
            
      </Slider>
    </div>
  

        </div>
    </Container>
   </section>
  )
}

export default Categories