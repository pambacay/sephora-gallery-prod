
"use client"
import { useState } from 'react'
export default function ShadeFinder(){
const [result,setResult]=useState(null)
async function findShade(){
const res=await fetch('/api/shade-match',{method:'POST',body:JSON.stringify({tone:'medium',undertone:'warm'})})
const data=await res.json();setResult(data)}
return(<div className="p-6"><button onClick={findShade} className="bg-black text-white px-4 py-2 rounded">Find My Shade</button>{result && <div className="mt-2">Recommended Shade: <b>{result.name}</b></div>}</div>)}
