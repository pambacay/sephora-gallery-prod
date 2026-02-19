
"use client"
import { useState,useEffect } from 'react'
import { motion } from 'framer-motion'
export default function InfiniteGallery(){
const [items,setItems]=useState([]); const [page,setPage]=useState(1)
function loadMore(){ const newItems=Array.from({length:6},(_,i)=>({id:page*6+i,img:`https://picsum.photos/300/300?random=${page*6+i}`})); setItems(prev=>[...prev,...newItems]); setPage(prev=>prev+1) }
useEffect(()=>{loadMore()},[])
useEffect(()=>{ function scroll(){ if(window.innerHeight+window.scrollY>=document.body.offsetHeight-300){loadMore()} } window.addEventListener("scroll",scroll); return()=>window.removeEventListener("scroll",scroll) },[page])
return(<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">{items.map(item=><motion.img key={item.id} src={item.img} initial={{opacity:0}} animate={{opacity:1}} className="rounded shadow"/>)}</div>)}
