"use client";
import {useState} from "react";
import Link from "next/link";
import {products,fa} from "@/lib/products";
import MetalArt from "../metal-art";
export default function Catalog(){const[q,setQ]=useState(""),[f,setF]=useState(""),[s,setS]=useState(1);
const list=products.filter(p=>p.name.includes(q)&&(!f||p.metal===f||p.kind===f)).sort((a,b)=>(a.price-b.price)*s);
return(<section><h2>محصولات</h2><p className="text-silver mb-4">محصولات و قیمت‌های این صفحه نمونه هستند.</p><div className="flex flex-wrap gap-3 mb-8"><input aria-label="جستجو" placeholder="جستجوی نام" className="field" value={q} onChange={e=>setQ(e.target.value)}/>
<select aria-label="دسته" className="field" onChange={e=>setF(e.target.value)}><option value="">همه</option>{["طلا","نقره","زیورآلات","شمش"].map(x=><option key={x}>{x}</option>)}</select>
<select aria-label="ترتیب" className="field" onChange={e=>setS(+e.target.value)}><option value={1}>ارزان‌ترین</option><option value={-1}>گران‌ترین</option></select></div>
{!list.length&&<p>محصولی پیدا نشد. جستجو یا دسته را تغییر دهید.</p>}
<div className="grid sm:grid-cols-3 gap-6">{list.map(p=><Link key={p.id} href={`/products/${p.id}`} className="border border-silver/30 p-5 transition-colors hover:border-gold"><div className="mb-3"><MetalArt kind={p.kind==="شمش"?"bar":p.id==="chain"?"chain":p.id==="cuff"?"cuff":"ring"} silver={p.metal==="نقره"}/></div><h3>{p.name}</h3><p className="text-silver">{p.purity}، {fa(p.grams)} گرم</p><p className="text-gold">{fa(p.price)} تومان</p></Link>)}</div></section>)}
