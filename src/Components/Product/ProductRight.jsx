import React, { useState } from 'react'
import Container from '../Layouts/Container'
import { Link } from 'react-router'
import product1 from '../../assets/Ourproduct1.png'
import product2 from '../../assets/Ourproduct2.png'
import product3 from '../../assets/Ourproduct3.png'
import product4 from '../../assets/Ourproduct4.png'
import { FaStar } from "react-icons/fa";
import { LuHeart } from "react-icons/lu";
import { LuEye } from "react-icons/lu";
import { FaRegStarHalfStroke } from "react-icons/fa6";


const OurProducts = () => {
  const [visible, setVisible] = useState(4)
  const LoadData=  ()=>{

    setVisible((prev)=>prev+4)
    
  }

  const products= [
    {
      name: 'The Breed Dry Dog Food coat',
      price: 100,
      rate:35,
      image: product1,
    },
    {
      name: 'CANON EOS DSLR Camera',
      price: 360,
      rate:95,
      image: product2,
    },
    {
      name: 'The ASUS FHD Gaming Laptop',
      price: 700,
     rate:95,
      image: product3,
    },
    {
      name: 'The Curology Product Set',
      price: 500,
      rate:95,
      image: product3,
    },
    {
      name: 'The Breed Dry Dog Food coat',
      price: 100,
      rate:35,
      image: product1,
    },
    {
      name: 'CANON EOS DSLR Camera',
      price: 360,
      rate:95,
      image: product2,
    },
    {
      name: 'The ASUS FHD Gaming Laptop',
      price: 700,
     rate:95,
      image: product3,
    },
    {
      name: 'The Curology Product Set',
      price: 500,
      rate:95,
      image: product3,
    },
    {
      name: 'The Breed Dry Dog Food coat',
      price: 100,
      rate:35,
      image: product1,
    },
    {
      name: 'CANON EOS DSLR Camera',
      price: 360,
      rate:95,
      image: product2,
    },
    {
      name: 'The ASUS FHD Gaming Laptop',
      price: 700,
     rate:95,
      image: product3,
    },
    {
      name: 'The Curology Product Set',
      price: 500,
      rate:95,
      image: product3,
    },
  ]
  return (
    <Container>
       <div>
      
          <div>
              <div className='flex items-center gap-x-4'>
                <div className='w-5 h-10 bg-[#DB4444] rounded-sm'></div>
                <p className='font-pop font-semibold text-base leading-5 text-[#DB4444]'>Our Products</p>
            </div>
             <h3 className='font-int font-semibold text-[36px] leading-12 tracking-[36] pt-5'>Explore Our Products</h3>
             </div>


 <div className='flex flex-wrap justify-between mt-15'>
        {
          products.slice(0,visible).map((product)=>(
           
                    <div className='mb-15'>
                     <div className='w-[270px] relative group'>
                      <div className='absolute top-0 right-0 mt-3 mr-3'>
                         <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full'>
                      <LuHeart className='w-6 h-6' />
                    </div>
                    <div className='w-9 h-9 bg-white flex items-center justify-center rounded-full mt-2'>
                      <LuEye className='w-6 h-6' />
                    </div>
                      </div>
                      <img className='py-[35px] px-10 bg-[#F5F5F5] rounded-sm ' src={product.image} alt="" />
                      <div className='absolute bottom-0 left-0 hidden group-hover:block '>
                        <p className=' py-2 px-[93px] bg-black text-white '>Add To Cart</p>
                    </div>
                      </div>


                    <p className='font-pop font-medium leading-6 text-black mt-4 mb-2'> {product.name}</p>
                    <div className='flex gap-x-4 mt-2'>
                      <p className='font-pop font-medium leading-6 text-[#DB4444]'> ${product.price}</p>
                      
                    </div>
                    <div className='flex items-center' >
                      <FaStar className='w-5 h-5 text-[#FFAD33]' />
                      <FaStar className='w-5 h-5 text-[#FFAD33]' />
                      <FaStar className='w-5 h-5 text-[#FFAD33]' />
                      <FaStar className='w-5 h-5 text-[#FFAD33]' />
                      <FaStar className='w-5 h-5 text-[#FFAD33]' />
                      <p className='font-pop font-semibold text[14px] leading-[21px] text-black/50 mr-2'>({product.rate})</p>
                    </div>
                  </div>
                
          )

          )
        }
         </div>



               {/* { visible<products.length && (
                <div className='text-center'>
                <button onClick={LoadData} className='font-pop text-white leading-6 py-4 px-12 rounded-sm bg-[#DB4444]'> View All Product</button>
                
               </div>
               )


               } */}
       </div>
        
    </Container>
  )
}

export default OurProducts