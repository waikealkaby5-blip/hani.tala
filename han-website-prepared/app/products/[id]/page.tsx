import {notFound} from "next/navigation";
import {products,fa} from "@/lib/products";
import Add from "./add";
import MetalArt from "../../metal-art";
export const generateStaticParams=()=>products.map(({id})=>({id}));
export default async function Page({params}:{params:Promise<{id:string}>}){const{id}=await params;const p=products.find(x=>x.id===id);if(!p)notFound();
return(<section><div className="grid md:grid-cols-2 gap-8 items-center"><MetalArt kind={p.kind==="شمش"?"bar":p.id==="chain"?"chain":p.id==="cuff"?"cuff":"ring"} silver={p.metal==="نقره"}/><div><h2>{p.name}</h2><p>{p.desc}</p><p className="text-silver">{p.metal}، {p.purity}، وزن {fa(p.grams)} گرم</p><p className="text-gold text-2xl my-4">{fa(p.price)} تومان ({fa(p.price*10)} ریال)</p><p className="text-silver text-sm mb-3">محصول و قیمت نمونه</p><Add id={p.id}/></div></div></section>)}
