import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Banner from '../../assets/Banner.jpg'
import Container from '../Layouts/Container';

const BannerRight = () => {
    var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    
        <div className='w-[80%]'>
        <Slider {...settings}>
      <div className=''>
        <img className='w-[full] ml-[45px] ' src={Banner} alt="" />
      </div>
      <div className='w-[full]'>
        <img src={Banner} alt="" />
      </div>
      <div className='w-[full]'>
        <img src={Banner} alt="" />
      </div>
     
      
    </Slider>
    </div>
    
  )
}

export default BannerRight