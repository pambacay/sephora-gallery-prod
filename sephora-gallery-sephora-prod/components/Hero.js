
"use client"
import { motion } from 'framer-motion'
export default function Hero(){ return (
<section className="bg-black text-white text-center p-20">
<motion.h1 initial={{opacity:0}} animate={{opacity:1}} className="text-5xl font-bold mb-4">Find Makeup That Works For YOU</motion.h1>
<p className="mb-6">Verified results from real people like you</p>
<button className="bg-red-500 px-6 py-3 rounded">Shop Now</button>
</section>)}
