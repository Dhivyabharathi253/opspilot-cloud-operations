import { useEffect, useState } from 'react'
import api from '../services/api'

function Deployments() {
  const [items,setItems]=useState([])
  const [form,setForm]=useState({application:'',version:'v1.0.0',environment:'Development',status:'In Progress',deployedBy:''})
  const [error,setError]=useState('')
  const load=()=>api.get('/deployments').then(r=>setItems(r.data)).catch(e=>setError(e.response?.data?.message||'Load failed'))
  useEffect(()=>{load()},[])
  const add=async e=>{e.preventDefault();try{await api.post('/deployments',form);setForm({...form,application:''});load()}catch(e){setError(e.response?.data?.message||'Create failed')}}
  const update=async(id,status)=>{try{await api.patch(`/deployments/${id}`,{status});load()}catch(e){setError(e.response?.data?.message||'Update failed')}}
  const remove=async id=>{if(!confirm('Delete deployment?'))return;try{await api.delete(`/deployments/${id}`);load()}catch(e){setError(e.response?.data?.message||'Delete failed')}}
  return <section><div className="page-heading"><div><p className="eyebrow">Delivery</p><h1>Deployments</h1></div></div>
    {error&&<p className="form-error">{error}</p>}
    <form className="panel" onSubmit={add}><h2>Record deployment</h2>
      <input placeholder="Application name" required value={form.application} onChange={e=>setForm({...form,application:e.target.value})}/>
      <input placeholder="Version" value={form.version} onChange={e=>setForm({...form,version:e.target.value})}/>
      <input placeholder="Deployed by" value={form.deployedBy} onChange={e=>setForm({...form,deployedBy:e.target.value})}/>
      <select value={form.environment} onChange={e=>setForm({...form,environment:e.target.value})}>{['Production','Staging','Development'].map(x=><option key={x}>{x}</option>)}</select>
      <button className="button button-primary">Add deployment</button>
    </form>
    <div className="panel"><h2>Deployment history ({items.length})</h2>
      {items.map(x=><article className="stat-card" key={x._id}><div><strong>{x.application}</strong><p>{x.version} · {x.environment} · {x.deployedBy}</p><p>Status: {x.status}</p></div>
        <select value={x.status} onChange={e=>update(x._id,e.target.value)}>{['Successful','Failed','In Progress'].map(s=><option key={s}>{s}</option>)}</select>
        <button type="button" onClick={()=>remove(x._id)}>Delete</button>
      </article>)}
      {!items.length&&<p className="muted">No deployments recorded.</p>}
    </div>
  </section>
}
export default Deployments
