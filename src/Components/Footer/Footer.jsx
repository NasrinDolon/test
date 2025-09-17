import React from 'react'
import logo from '../../assets/Logo1.png'
import Container from '../Layouts/Container'
import arrow from '../../assets/Arrow.png'
const Footer = () => {
  return (
<div className='bg-black'>
     <Container>
     <div className='bg-black flex justify-between py-20'>
    
     <div>
       <img src={logo} alt="" />
      <h4 className='text-white font-pop font-medium text-[20px] leading-[28px] py-6'>Subscribe</h4>
      <p className='text-white font-pop leading-6'>Get 10% off your first order</p>
      <div className='relative'>
        <input type="text" className='text-white font-pop leading-6 py-2 pl-4' placeholder='Enter your email' />
        <img className='absolute top-[27%] right-[8%]' src={arrow} alt="" />
      </div>
     </div>

     <div>
       <h4 className='text-white font-pop font-medium text-[20px] leading-[28px] pb-6'>Subscribe</h4>
      <p className='text-white font-pop leading-6'>111 Bijoy sarani, Dhaka,  DH 1515,<br />Bangladesh.</p>
      <p className='text-white font-pop leading-6'>exclusive@gmail.com</p>
      <p className='text-white font-pop leading-6'>+88015-88888-9999</p>
     </div>
     <div>
       <h4 className='text-white font-pop font-medium text-[20px] leading-[28px] pb-6'>Account</h4>
      <p className='text-white font-pop leading-6'>My Account</p>
      <p className='text-white font-pop leading-6'>Login / Register</p>
      <p className='text-white font-pop leading-6'>Cart</p>
      <p className='text-white font-pop leading-6'>Wishlist</p>
      <p className='text-white font-pop leading-6'>Shop</p>
     </div>
     <div>
       <h4 className='text-white font-pop font-medium text-[20px] leading-[28px] pb-6'>Account</h4>
      <p className='text-white font-pop leading-6'>My Account</p>
      <p className='text-white font-pop leading-6'>Login / Register</p>
      <p className='text-white font-pop leading-6'>Cart</p>
      <p className='text-white font-pop leading-6'>Wishlist</p>
     </div>
     <div>
       <h4 className='text-white font-pop font-medium text-[20px] leading-[28px] pb-6'>Account</h4>
     </div>
    </div>
   </Container>
</div>
  )
}

export default Footer