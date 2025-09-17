import React from 'react'
import Container from '../Layouts/Container'
import product1 from '../../assets/product1.png'
import product2 from '../../assets/product2.png'
import product3 from '../../assets/product3.png'
import product4 from '../../assets/product4.png'
import { FaStar } from "react-icons/fa";
import { LuHeart } from "react-icons/lu";
import { LuEye } from "react-icons/lu";
import { FaRegStarHalfStroke } from "react-icons/fa6";

const BestSelling = () => {
  return (
    <Container>
        <div className='border-t border-gray-200'>
          <div className='pt-[27px] pb-[122px]'>
            <div className='flex items-center gap-x-4 mb-4'>
                <div className='w-5 h-10 bg-[#DB4444] rounded-sm'></div>
                <p className='font-pop font-semibold text-base leading-5 text-[#DB4444]'>This Month</p>
            </div>
           <div className='flex justify-between items-center'>
             <h3 className='font-int font-semibold text-[36px] leading-12 tracking-[36] '>Best Selling Products</h3>
             <a className='font-pop font-medium text-base text-white bg-[#DB4444] py-4 px-12 rounded-sm' href="">View All</a>
           </div>
          

        <div className='flex justify-between mt-15'>
            <div>
            <div className='w-[270px] relative'>
              <div className='absolute top-0 right-0 mt-3 mr-3'>
                 <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full'>
              <LuHeart className='w-6 h-6' />
            </div>
            <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full mt-2'>
              <LuEye className='w-6 h-6' />
            </div>
              </div>
              <img className='py-[35px] px-10 bg-[#F5F5F5] rounded-sm ' src={product1} alt="" />
            </div>
            <p className='font-pop font-medium leading-6 text-black mt-4 mb-2'> The north coat</p>
            <div className='flex gap-x-4 mt-2'>
              <p className='font-pop font-medium leading-6 text-[#DB4444]'> $260</p>
              <del className='font-pop font-medium leading-6 text-black/50'> $360</del>
            </div>
            <div className='flex items-center' >
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <p className='font-pop font-semibold text[14px] leading-[21px] text-black/50 mr-2'>(65)</p>
            </div>
          </div>
          <div>
            <div className='w-[270px] relative'>
              <div className='absolute top-0 right-0 mt-3 mr-3'>
                 <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full'>
              <LuHeart className='w-6 h-6' />
            </div>
            <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full mt-2'>
              <LuEye className='w-6 h-6' />
            </div>
              </div>
              <img className='py-[35px] px-10 bg-[#F5F5F5] rounded-sm ' src={product2} alt="" />
            </div>
            <p className='font-pop font-medium leading-6 text-black mt-4 mb-2'> Gucci duffle bag</p>
            <div className='flex gap-x-4 mt-2'>
              <p className='font-pop font-medium leading-6 text-[#DB4444]'> $960</p>
              <del className='font-pop font-medium leading-6 text-black/50'> $1160</del>
            </div>
            <div className='flex items-center' >
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaRegStarHalfStroke className='w-5 h-5 text-[#FFAD33]' />
              <p className='font-pop font-semibold text[14px] leading-[21px] text-black/50 mr-2'>(65)</p>
            </div>
          </div>
          <div>
            <div className='w-[270px] relative'>
              <div className='absolute top-0 right-0 mt-3 mr-3'>
                 <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full'>
              <LuHeart className='w-6 h-6' />
            </div>
            <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full mt-2'>
              <LuEye className='w-6 h-6' />
            </div>
              </div>
              <img className='py-[35px] px-10 bg-[#F5F5F5] rounded-sm ' src={product3} alt="" />
            </div>
            <p className='font-pop font-medium leading-6 text-black mt-4 mb-2'>RGB liquid CPU Cooler</p>
            <div className='flex gap-x-4 mt-2'>
              <p className='font-pop font-medium leading-6 text-[#DB4444]'> $160</p>
              <del className='font-pop font-medium leading-6 text-black/50'> $170</del>
            </div>
            <div className='flex items-center' >
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaRegStarHalfStroke className='w-5 h-5 text-[#FFAD33]' />
              <p className='font-pop font-semibold text[14px] leading-[21px] text-black/50 mr-2'>(65)</p>
            </div>
          </div>
          <div>
            <div className='w-[270px] relative'>
              <div className='absolute top-0 right-0 mt-3 mr-3'>
                 <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full'>
              <LuHeart className='w-6 h-6' />
            </div>
            <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full mt-2'>
              <LuEye className='w-6 h-6' />
            </div>
              </div>
              <img className='py-[35px] px-10 bg-[#F5F5F5] rounded-sm ' src={product4} alt="" />
            </div>
            <p className='font-pop font-medium leading-6 text-black mt-4 mb-2'>Small BookSelf</p>
            <div className='flex gap-x-4 mt-2'>
              <p className='font-pop font-medium leading-6 text-[#DB4444]'> $360</p>
              
            </div>
            <div className='flex items-center' >
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <FaStar className='w-5 h-5 text-[#FFAD33]' />
              <p className='font-pop font-semibold text[14px] leading-[21px] text-black/50 mr-2'>(65)</p>
            </div>
          </div>
        </div>


          </div>
        </div>
    </Container>
  )
}

export default BestSelling