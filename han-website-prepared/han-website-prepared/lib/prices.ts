type Row={name:string;toman:number;change:number|null;at:string|null};
const demo:[string,string,number,number][]=[["طلای ۱۸ عیار (گرم)","18ayar",16000000,1],["سکهٔ امامی","sekkeh",170000000,1000],["نیم سکه","nim",90000000,1000],["ربع سکه","rob",52000000,1000]];
export async function getPrices():Promise<{live:boolean;rows:Row[]}>{
 let data:any=null;const key=process.env.NAVASAN_API_KEY;
 if(key)try{const r=await fetch(`https://api.navasan.tech/latest/?api_key=${key}`,{next:{revalidate:21600}});if(r.ok)data=await r.json()}catch{}
 const live=!!data&&demo.every(([,c])=>Number(data[c]?.value)>0);
 const rows:Row[]=demo.map(([name,c,sample,mult])=>live?{name,toman:Number(data[c].value)*mult,change:Number(data[c].change)*mult,at:data[c].date??null}:{name,toman:sample,change:null,at:null});
 const g=rows[0];rows.splice(1,0,{...g,name:"طلای ۲۴ عیار (محاسبه از ۱۸)",toman:Math.round(g.toman*4/3),change:g.change===null?null:Math.round(g.change*4/3)});
 return{live,rows}}
