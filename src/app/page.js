import Footer from '@/component/Footer'
import GrowthHero from '@/component/GrowthHero'
import Header from '@/component/Header'
import PricingPlans from '@/component/PricingPlans'
import React from 'react'

const page = () => {
  return (
    <div>
      <Header />
      <GrowthHero />
      <PricingPlans />
      <Footer />
    </div>
  )
}

export default page