import Link from "next/link";
import {getPrices} from "@/lib/prices";
import {products,fa} from "@/lib/products";
import MetalArt from "./metal-art";
export const revalidate=21600;
export default async function Home(){const{live,rows}=await getPrices();const tg=process.env.NEXT_PUBLIC_TELEGRAM,wa=process.env.NEXT_PUBLIC_WHATSAPP;return(<>
<section className="grid md:grid-cols-2 gap-10 items-center"><div><h1 className="text-6xl mb-4">طلا و نقره‌ای به نام هان</h1><p className="text-silver mb-6">زیورآلات و شمش، با وزن و عیار روشن.</p><Link href="/products" className="btn">دیدن محصولات</Link></div>
<div className="mx-auto w-full max-w-md"><MetalArt/><p className="text-center text-silver text-sm mt-2">تصویرسازی هان</p></div></section>
<section><h2>قیمت بازار</h2><p className="text-gold mb-3">{live?"داده از نوسان، هر ۶ ساعت به‌روز می‌شود":"این قیمت‌ها نمونه‌اند و واقعی نیستند"}</p>
<div className="overflow-x-auto"><table className="w-full text-right whitespace-nowrap"><thead className="text-silver"><tr><th>کالا</th><th>تومان</th><th>ریال</th><th>تغییر (تومان)</th><th>به‌روزرسانی</th></tr></thead><tbody>
{rows.map(r=><tr key={r.name} className="border-t border-silver/20"><td className="py-3 pe-4">{r.name}</td><td>{fa(r.toman)}</td><td>{fa(r.toman*10)}</td><td dir="ltr">{r.change===null?"نامشخص":fa(r.change)}</td><td>{r.at??"نامشخص"}</td></tr>)}</tbody></table></div></section>
<section><h2>برگزیده‌ها</h2><div className="grid sm:grid-cols-3 gap-6">{products.slice(0,3).map(p=><Link key={p.id} href={`/products/${p.id}`} className="border-b border-gold pb-3 hover:text-gold">{p.name}<br/>{fa(p.price)} تومان</Link>)}</div></section>
<section id="about"><h2>داستان هان</h2><p className="max-w-2xl">نام این خانه از زنی ایرانی به نام هان آمده است. می‌خواهیم هر قطعه با وزن، عیار و قیمت روشن به دست شما برسد.</p></section>
<section id="faq"><h2>پرسش‌های پرتکرار</h2><details><summary>قیمت محصولات نهایی است؟</summary><p>فعلاً قیمت‌ها نمونه‌اند. پیش از خرید قیمت نهایی را بپرسید.</p></details><details><summary>چطور سفارش بدهم؟</summary><p>محصول را به سبد اضافه کنید و فهرست را در واتساپ بفرستید.</p></details>
<div className="flex gap-4 mt-8">{wa&&<a className="btn" href={`https://wa.me/${wa}`}>واتساپ</a>}{tg&&<a className="btn" href={`https://t.me/${tg}`}>تلگرام</a>}</div></section></>)}
