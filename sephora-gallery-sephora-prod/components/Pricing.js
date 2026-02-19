
"use client"
import AddToCart from './AddToCart'
export default function Pricing(){ return (
<section className="p-16 text-center">
<h2 className="text-3xl font-bold mb-8">Choose Your Option</h2>
<div className="flex flex-col md:flex-row gap-6 justify-center">
<div className="border p-6"><h3>Single Product</h3><p className="text-2xl">$39</p></div>
<div className="border p-6 bg-red-500 text-white scale-110">
<h3>Bundle (Best Value)</h3><p className="text-2xl">$59</p><p>Foundation + Primer + Spray</p><p className="font-bold">Save 40%</p><AddToCart/></div></div></section>)}
