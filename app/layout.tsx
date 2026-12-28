import "./globals.css";
import Link from "next/link";
export const metadata={title:{default:"هان | طلا و نقره",template:"%s | هان"},description:"زیورآلات و شمش طلا و نقرهٔ هان"};
export default function Layout({children}:{children:React.ReactNode}){return(
<html lang="fa" dir="rtl"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Markazi+Text:wght@500&family=Vazirmatn:wght@300;500&display=swap"/></head><body>
<header className="flex flex-wrap justify-between gap-4 px-5 py-4 border-b border-gold/30">
<Link href="/" className="font-display text-3xl text-gold">هان <small className="text-silver text-sm">HAN Gold &amp; Silver</small></Link>
<nav className="flex gap-5"><Link href="/products">محصولات</Link><Link href="/#about">داستان هان</Link><Link href="/#faq">پرسش‌ها</Link><Link href="/cart">سبد خرید</Link></nav></header>
<main>{children}</main>
<footer className="border-t border-gold/30 text-center text-silver text-sm p-6">{process.env.NEXT_PUBLIC_ADDRESS||"نشانی فروشگاه هنوز ثبت نشده است"} {process.env.NEXT_PUBLIC_PHONE}</footer>
</body></html>)}
