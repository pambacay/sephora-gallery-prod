
import { NextResponse } from 'next/server'
const shades=[{name:'Porcelain',tone:'light',undertone:'cool'},{name:'Vanilla',tone:'light',undertone:'warm'},{name:'Beige',tone:'medium',undertone:'neutral'},{name:'Caramel',tone:'medium',undertone:'warm'},{name:'Espresso',tone:'dark',undertone:'cool'}]
export async function POST(req){ const {tone,undertone}=await req.json(); const match=shades.find(s=>s.tone===tone&&s.undertone===undertone); return NextResponse.json(match||shades[0])}
