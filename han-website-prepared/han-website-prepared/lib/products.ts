export type Product={id:string;name:string;metal:"طلا"|"نقره";kind:"زیورآلات"|"شمش";grams:number;purity:string;price:number;desc:string};
// نمونه؛ پیش از فروش با موجودی واقعی جایگزین شود. قیمت‌ها به تومان
export const products:Product[]=[
{id:"ring",name:"انگشتر مهتاب",metal:"طلا",kind:"زیورآلات",grams:3.2,purity:"۱۸ عیار",price:52000000,desc:"انگشتری ساده با سطح صیقلی."},
{id:"chain",name:"زنجیر سرو",metal:"طلا",kind:"زیورآلات",grams:6.5,purity:"۱۸ عیار",price:108000000,desc:"زنجیر بافت ریز برای هر روز."},
{id:"bar-g",name:"شمش طلای ۵ گرمی",metal:"طلا",kind:"شمش",grams:5,purity:"۹۹۹٫۹",price:112000000,desc:"شمش کوچک برای پس‌انداز."},
{id:"cuff",name:"دستبند باران",metal:"نقره",kind:"زیورآلات",grams:18,purity:"۹۲۵",price:9500000,desc:"دستبند باز نقره."},
{id:"bar-s",name:"شمش نقرهٔ ۱۰۰ گرمی",metal:"نقره",kind:"شمش",grams:100,purity:"۹۹۹",price:36000000,desc:"شمش نقرهٔ خالص."}];
export const fa=(n:number)=>n.toLocaleString("fa-IR");
