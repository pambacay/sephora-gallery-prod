
"use client"
import Hero from '../components/Hero'
import TrustBar from '../components/TrustBar'
import PAS from '../components/PAS'
import Gallery from '../components/Gallery'
import Pricing from '../components/Pricing'
import RiskReversal from '../components/RiskReversal'
import ShadeFinder from '../components/ShadeFinder'

export default function Page(){
  return (
    <main>
      <Hero/>
      <TrustBar/>
      <PAS/>
      <ShadeFinder/>
      <Gallery/>
      <Pricing/>
      <RiskReversal/>
    </main>
  )
}
