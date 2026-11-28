"use client";
import {useState,useEffect} from "react";
import type {Tab} from "./Header";
const lines:Record<Tab,string>={feed:"Coffee first. Show me your cleanest work.",compete:"Time to earn those bragging rights.",post:"Show the details. Good work deserves proof.",ahj:"Check the code, not the rumor mill.",profile:"Build a reputation worth showing off.",toolbox:"Share what works across the trades.",jobs:"Good crews build great work.",notifications:"You've got field updates.",admin:"Keep the shop clean."};
export default function ShopGremlin({tab}:{tab:Tab}){
 const [step,setStep]=useState(0);
 const [paused,setPaused]=useState(false);
 const [hidden,setHidden]=useState(false);
 const [pos,setPos]=useState({x:0,y:0,ready:false});
 const [walking,setWalking]=useState(false);
 useEffect(()=>{const measure=()=>{const root=document.querySelector(".trd-shell");if(!root)return;const targets=Array.from(root.querySelectorAll("header, section")).filter(el=>{const r=el.getBoundingClientRect();return r.width>240&&r.top>=110&&r.top<window.innerHeight-50});const el=targets[step%Math.max(1,targets.length)];if(!el||window.innerWidth<768){setPos({x:0,y:0,ready:false});return}const r=el.getBoundingClientRect();setPos({x:Math.max(8,Math.min(window.innerWidth-120,r.right-120)),y:Math.max(8,r.top-105),ready:true})};measure();window.addEventListener("scroll",measure,{passive:true});window.addEventListener("resize",measure);return()=>{window.removeEventListener("scroll",measure);window.removeEventListener("resize",measure)}},[step,tab,hidden]);
 useEffect(()=>{const start=window.setTimeout(()=>setWalking(true),0);const stop=window.setTimeout(()=>setWalking(false),1400);return()=>{window.clearTimeout(start);window.clearTimeout(stop)}},[step]);
 useEffect(()=>{if(paused||hidden||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const t=window.setInterval(()=>setStep(s=>(s+1)%3),12000);return()=>window.clearInterval(t)},[paused,hidden]);
 return <aside aria-label="Shop Gremlin guide" className="gremlin-guide gremlin-live">
 <button className="gremlin-toggle" onClick={()=>setHidden(h=>!h)}>{hidden?"Show Shop Gremlin":"Hide Shop Gremlin"}</button>
 {!hidden&&<div className="gremlin-roamer" data-stop={step} data-walking={walking&&!paused} data-paused={paused} style={{left:pos.x,top:pos.y,visibility:pos.ready?"visible":"hidden"}}>
 <div className="gremlin-speech">{step===0?lines[tab]:step===1?(tab==="compete"?"Polishing the trophy. Earn it.":tab==="ahj"?"Inspection time. Where is my clipboard?":"Checking the details. No shortcuts."): "Anybody seen my 10mm socket?"}<button onClick={()=>setPaused(p=>!p)}>{paused?"Resume":"Pause"} roaming</button></div>
 <button className="gremlin-character" aria-label="Move Shop Gremlin to next spot" onClick={()=>setStep(s=>(s+1)%3)}>
 <svg viewBox="0 0 160 190" role="img" aria-label="Green shop gremlin in work overalls and cap">
 <g stroke="#171a16" strokeWidth="3" strokeLinejoin="round">
 <g className="gremlin-leg-a"><path fill="#343b40" d="M53 126h25l-4 42H50z"/><path fill="#62482f" d="M50 160h24l8 17H39q-5-9 11-17z"/></g>
 <g className="gremlin-leg-b"><path fill="#343b40" d="M82 126h25l6 42H88z"/><path fill="#62482f" d="M88 160h25l13 17H83z"/></g>
 <path fill="#343b40" d="M48 83q32-17 64 0l8 51q-40 18-80 0z"/>
 <path fill="#b78b54" d="M54 83h9v42h-9zM97 83h9v42h-9z"/>
 <path fill="#755438" d="M42 126h76v12H42z"/><rect x="72" y="125" width="16" height="14" rx="2" fill="#b9b9ac"/>
 <path fill="#71834c" d="M48 87 26 108 39 122 59 99M112 87l20 19-8 15-24-22"/>
 <path fill="#82965a" d="M44 43 5 24l17 38 24 8M116 43l39-19-17 38-24 8"/>
 <path fill="#a69b6a" d="M13 33l24 15-9 9M147 33l-24 15 9 9"/>
 <path fill="#83965b" d="M39 40q41-27 82 0l-3 33q-38 37-76 0z"/>
 <path fill="#22282b" d="M35 43q-2-39 45-39 44 0 45 38l-31-8-36 9z"/>
 <path fill="#3f4648" d="M34 43q37-21 75-8l-8 9-48 7z"/>
 <text x="77" y="27" fill="#e8e0d2" stroke="none" fontSize="15" fontWeight="900">TW</text>
 <path fill="#eee5c9" d="M48 54l25 4-8 12-13-4zM112 54l-25 4 8 12 13-4z"/>
 <circle cx="62" cy="61" r="4" fill="#24291b"/><circle cx="98" cy="61" r="4" fill="#24291b"/>
 <path fill="#647b43" d="M80 57l-10 18 19 1z"/>
 <path fill="#29221a" d="M58 81q23 15 45-3-10 24-31 17z"/><path fill="#eee5c9" d="M65 85l6 9 4-7m15 0 5 5 3-9"/>
 <g className="gremlin-mug"><path fill="#c4c3b8" d="M15 104h27v30H15z"/><path fill="none" stroke="#c4c3b8" strokeWidth="5" d="M15 109Q0 105 4 120l11 5"/><path stroke="#c76a29" d="M20 114h17m-17 5h17"/></g>
 {step===1&&tab==="compete"&&<g fill="#d9a443"><path d="M115 99h24v15q-12 15-24 0zM125 120h5v13h-5zM119 133h17v5h-17z"/><path fill="none" stroke="#d9a443" d="M115 102h-7q0 15 10 15m21-15h7q0 15-10 15"/></g>}{step===1&&tab==="ahj"&&<g><rect x="108" y="100" width="34" height="42" rx="3" fill="#b18b59"/><rect x="113" y="106" width="24" height="30" fill="#eee5c9"/><path d="M117 114h16m-16 7h16m-16 7h10" stroke="#343b40"/></g>}</g></svg></button></div>}
 </aside>
}
