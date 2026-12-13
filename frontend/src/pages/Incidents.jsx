import { useEffect, useState } from 'react'
import api from '../services/api'

function Incidents() {
  const [items,setItems] = useState([])
  const [form,setForm] = useState({title:'',description:'',severity:'Medium',service:'General'})
  const [error,setError] = useState('')
  const load=()=>api.get('/incidents').then(r=>setItems(r.data)).catch(e=>setError(e.response?.data?.message||'Load failed'))
  useEffect(()=>{load()},[])
  const add=async e=>{e.preventDefault();try{await api.post('/incidents',form);setForm({title:'',description:'',severity:'Medium',service:'General'});load()}catch(e){setError(e.response?.data?.message||'Create failed')}}
  const update=async(id,status)=>{try{await api.patch(`/incidents/${id}`,{status});load()}catch(e){setError(e.response?.data?.message||'Update failed')}}
  const remove=async id=>{if(!confirm('Delete incident?'))return;try{await api.delete(`/incidents/${id}`);load()}catch(e){setError(e.response?.data?.message||'Delete failed')}}
  return <section><div className="page-heading"><div><p className="eyebrow">Response</p><h1>Incidents</h1></div></div>
    {error&&<p className="form-error">{error}</p>}
    <form className="panel" onSubmit={add}><h2>Report incident</h2>
      <input placeholder="Incident title" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
      <input placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
      <input placeholder="Affected service" value={form.service} onChange={e=>setForm({...form,service:e.target.value})}/>
      <select value={form.severity} onChange={e=>setForm({...form,severity:e.target.value})}>{['Critical','High','Medium','Low'].map(x=><option key={x}>{x}</option>)}</select>
      <button className="button button-primary">Create incident</button>
    </form>
    <div className="panel"><h2>Incident queue ({items.length})</h2>
      {items.map(x=><article className="stat-card" key={x._id}><div><strong>{x.title}</strong><p>{x.severity} · {x.service}</p><p>Status: {x.status}</p></div>
        <select value={x.status} onChange={e=>update(x._id,e.target.value)}>{['Open','Investigating','Resolved'].map(s=><option key={s}>{s}</option>)}</select>
        <button type="button" onClick={()=>remove(x._id)}>Delete</button>
      </article>)}
      {!items.length&&<p className="muted">No incidents recorded.</p>}
    </div>
  </section>
}
export default Incidents
