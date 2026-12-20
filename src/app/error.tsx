"use client";
import { Icon } from "@/icons";
export default function Error({ reset }:{ reset:()=>void }){
  return <main className="wrap section"><div className="empty">
    <div className="empty-ic"><Icon name="alert" size={34}/></div>
    <p>Kuch gadbad ho gayi. Dobara try karein.</p>
    <button className="btn" onClick={reset}>Dobara Try Karein</button></div></main>; }
