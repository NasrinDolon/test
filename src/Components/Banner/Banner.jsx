import React from 'react'
import BannerLeft from './BannerLeft'
import BannerRight from './BannerRight'
import Container from '../Layouts/Container'

const Banner = () => {
  return (
    <Container>
        <div className='mt-10 flex'>
        <BannerLeft/>
        <BannerRight/>
    </div>
    </Container>
  )
}

export default Banner