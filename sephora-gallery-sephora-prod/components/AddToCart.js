
"use client"
export default function AddToCart(){ async function checkout(){ const res=await fetch('/api/checkout',{method:'POST'}); const data=await res.json(); window.location=data.url } return(<button onClick={checkout} className="bg-black text-white px-6 py-3 rounded mt-4">Checkout Bundle</button>)}
