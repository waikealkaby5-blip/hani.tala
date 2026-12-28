"use client";
import {useState} from "react";
export default function Add({id}:{id:string}){const[done,setDone]=useState(false);
return <button className="btn" onClick={()=>{try{const c:string[]=JSON.parse(localStorage.getItem("cart")||"[]");localStorage.setItem("cart",JSON.stringify([...c,id]));setDone(true)}catch{}}}>{done?"به سبد اضافه شد":"افزودن به سبد"}</button>}
