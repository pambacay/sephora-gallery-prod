
import Stripe from 'stripe'
import { NextResponse } from 'next/server'
const stripe=new Stripe(process.env.STRIPE_SECRET_KEY)
export async function POST(){ const session=await stripe.checkout.sessions.create({payment_method_types:['card'],line_items:[{price_data:{currency:'usd',product_data:{name:'Bundle'},unit_amount:5900},quantity:1}],mode:'payment',success_url:'http://localhost:3000',cancel_url:'http://localhost:3000'}); return NextResponse.json({url:session.url})}
