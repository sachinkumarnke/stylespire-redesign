export default function Loading(){
  return <main className="wrap section" aria-busy="true" aria-label="Load ho raha hai">
    <div className="skeleton" style={{height:44,maxWidth:420,marginBottom:22}}/>
    <div className="grid">{[1,2,3,4].map(i=>
      <div key={i}><div className="skeleton" style={{aspectRatio:"4/5"}}/>
        <div className="skeleton" style={{height:18,marginTop:12}}/>
        <div className="skeleton" style={{height:18,marginTop:8,width:"55%"}}/></div>)}
    </div>
    <p className="muted" role="status">StyleSpire Collection load ho raha hai…</p>
  </main>;
}
