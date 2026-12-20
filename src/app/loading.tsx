export default function Loading(){
  return <main className="wrap section" aria-busy="true">
    <div className="skeleton" aria-hidden="true" style={{height:44,maxWidth:420,marginBottom:22}}/>
    <div className="grid" aria-hidden="true">{[1,2,3,4].map(i=>
      <div key={i}><div className="skeleton" style={{aspectRatio:"4/5"}}/>
        <div className="skeleton" style={{height:18,marginTop:12}}/>
        <div className="skeleton" style={{height:18,marginTop:8,width:"55%"}}/></div>)}
    </div>
  </main>;
}
