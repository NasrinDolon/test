import React from 'react'
import Container from '../Layouts/Container'
import Arrival1 from '../../assets/arrival1.png'
import Arrival2 from '../../assets/arrival2.png'
import Arrival3 from '../../assets/arrival3.png'
import Arrival4 from '../../assets/arrival4.png'

const NewArrival = () => {
  return (
   <Container>

     <div className='mt-[42px] flex justify-between' >
        <div className='w-[49%]'>
            <img src={Arrival1} alt="" />
        </div>
        <div className='w-[49%] flex flex-col justify-between'>
            <img className='w-[full]' src={Arrival2} alt="" />
          
            <div className='flex justify-between'>
                  <img className='w-[full]' src={Arrival3} alt="" />
                    <img className='w-[full]mr-2' src={Arrival4} alt="" />
            </div>
        </div>
     </div>
   </Container>
  )
}

export default NewArrival