"use client";
export default function Error({ reset }:{ reset:()=>void }){
  return <main className="wrap section"><div className="empty"><div className="big">⚠️</div>
    <p>Kuch gadbad ho gayi. Dobara try karein.</p>
    <button className="btn" onClick={reset}>Dobara Try Karein</button></div></main>; }
