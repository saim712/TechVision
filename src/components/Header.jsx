import React from 'react'
// import tech_benner from '../assets/tech_benner.png'
import tech_banner_ban from '../assets/tech_banner_ban.png'
import benner_mobile from '../assets/benner_mobile.png'
import well_aspect_banner from '../assets/well_aspect_banner.png'

function Header() {
  return (
    <>
      <div className='w-full h-screen overflow-hidden'>
        <img  className="hidden w-full md:block min-h-[740px] " src={well_aspect_banner} alt="" />
        <img className='md:hidden w-full min-h-[740px]' src={benner_mobile} alt="mobile_banner" />
      </div>
    </>
  )
}

export default Header
