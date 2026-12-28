"use client";
import {useEffect,useState} from "react";
import {products,fa} from "@/lib/products";
export default function Cart(){const[ids,setIds]=useState<string[]>([]);
useEffect(()=>{try{setIds(JSON.parse(localStorage.getItem("cart")||"[]"))}catch{}},[]);
const items=ids.flatMap(i=>products.filter(p=>p.id===i));const total=items.reduce((n,p)=>n+p.price,0);const wa=process.env.NEXT_PUBLIC_WHATSAPP;
const remove=(n:number)=>{const next=ids.filter((_,i)=>i!==n);setIds(next);localStorage.setItem("cart",JSON.stringify(next))};
return(<section><h2>سبد خرید</h2>{!items.length?<p>سبد شما خالی است. از صفحهٔ محصولات انتخاب کنید.</p>:<>{items.map((p,n)=><p key={n}>{p.name}، {fa(p.price)} تومان <button className="text-gold mx-3" onClick={()=>remove(n)}>حذف</button></p>)}<p className="text-xl my-4">جمع: {fa(total)} تومان</p>
{wa?<a className="btn" href={`https://wa.me/${wa}?text=${encodeURIComponent("سفارش: "+items.map(p=>p.name).join("، "))}`}>ارسال سفارش در واتساپ</a>:<p>شمارهٔ سفارش هنوز تنظیم نشده است.</p>}</>}</section>)}
