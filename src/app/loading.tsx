export default function Loading(){ return <main className="wrap section"><div className="grid">
  {[1,2,3,4].map(i=><div key={i} className="skeleton"/>)}</div></main>; }
