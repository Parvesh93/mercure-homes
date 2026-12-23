"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function PhotoGallery({images,alt,compact=false}:{images:readonly string[];alt:string;compact?:boolean}) {
 const [selected,setSelected]=useState<number|null>(null);
 useEffect(()=>{
  if(selected===null)return;
  const old=document.body.style.overflow;document.body.style.overflow="hidden";
  const key=(e:KeyboardEvent)=>{
   if(e.key==="Escape")setSelected(null);
   if(e.key==="ArrowRight")setSelected(i=>i===null?null:(i+1)%images.length);
   if(e.key==="ArrowLeft")setSelected(i=>i===null?null:(i-1+images.length)%images.length);
  };window.addEventListener("keydown",key);return()=>{document.body.style.overflow=old;window.removeEventListener("keydown",key)};
 },[selected,images.length]);
 return <>
  <div className={compact?"grid grid-cols-2 gap-1.5 sm:grid-cols-3":"grid grid-cols-2 gap-2 sm:grid-cols-3"}>
   {images.map((image,i)=><button type="button" key={image+i} onClick={()=>setSelected(i)}
      className="group relative block overflow-hidden focus-visible:outline-2 focus-visible:outline-ochre" aria-label={alt+" — open photo "+(i+1)}>
      <img src={image} alt={alt+" · photo "+(i+1)} loading="lazy" className={"w-full object-cover transition-transform duration-500 group-hover:scale-[1.025] "+(compact?"aspect-[4/3]":"aspect-[4/3]")} />
    </button>)}
  </div>
  {selected!==null && typeof document!=="undefined" && createPortal(
   <div role="presentation" className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-3 sm:p-10" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}>
    <div role="dialog" aria-modal="true" aria-label={alt+" photo viewer"} className="relative flex h-full w-full items-center justify-center">
      <button autoFocus type="button" aria-label="Close image" onClick={()=>setSelected(null)} className="absolute right-2 top-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/70 text-2xl text-white">×</button>
      <button type="button" aria-label="Previous photo" onClick={()=>setSelected(i=>(i===null?0:(i-1+images.length)%images.length))} className="absolute left-1 top-1/2 z-10 bg-black/65 px-4 py-3 text-white">←</button>
      <img src={images[selected]} alt={alt+" photo "+(selected+1)} className="max-h-[90svh] max-w-full object-contain" />
      <button type="button" aria-label="Next photo" onClick={()=>setSelected(i=>(i===null?0:(i+1)%images.length))} className="absolute right-1 top-1/2 z-10 bg-black/65 px-4 py-3 text-white">→</button>
      <span className="absolute bottom-1 text-xs tracking-widest text-white">{selected+1} / {images.length}</span>
    </div>
   </div>,document.body)}
 </>;
}
