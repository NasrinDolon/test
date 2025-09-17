import React from 'react'
import Container from '../Layouts/Container'
import Offer from '../../assets/Offer.png'


const Offers = () => {
  return (
   <Container>
     <div className='bg-[url(./assets/offer.png)] py-[69px] pl-[56px] mb-[161px]'>
           <div>
            <p className=' font-pop font-semibold text-[#00FF66] leading-5'>Categories</p>
            <h2 className='w-[443px] font-int font-semibold text-[48px] leadinh-15 tracking-[4%] text-white my-8'>Enhance Your Music Experience</h2>
            <a className='font-pop font-medium leading-6 text-white bg-[#00FF66] py-4 px-12 rounded-sm' href="">Buy Now! </a>
           </div>
     </div>
   </Container>
  )
}

export default Offers