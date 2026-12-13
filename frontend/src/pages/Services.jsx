import { useEffect, useState } from 'react'
import api from '../services/api'

function Services() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ name:'', provider:'Other', environment:'Development', status:'Running', region:'' })
  const [error, setError] = useState('')

  const load = () => api.get('/services').then(r => setItems(r.data)).catch(e => setError(e.response?.data?.message || 'Could not load services'))
  useEffect(() => { load() }, [])

  const add = async e => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/services', form)
      setForm({ name:'', provider:'Other', environment:'Development', status:'Running', region:'' })
      load()
    } catch (e) { setError(e.response?.data?.message || 'Could not add service') }
  }

  const update = async (id, status) => {
    try { await api.patch(`/services/${id}`, { status }); load() }
    catch (e) { setError(e.response?.data?.message || 'Update failed') }
  }

  const remove = async id => {
    if (!confirm('Delete this service?')) return
    try { await api.delete(`/services/${id}`); load() }
    catch (e) { setError(e.response?.data?.message || 'Delete failed') }
  }

  return <section>
    <div className="page-heading"><div><p className="eyebrow">Infrastructure</p><h1>Services</h1><p className="muted">Manage your service inventory.</p></div></div>
    {error && <p className="form-error">{error}</p>}
    <form className="panel" onSubmit={add}>
      <h2>Add service</h2>
      <input placeholder="Service name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Provider" value={form.provider} onChange={e=>setForm({...form,provider:e.target.value})}/>
      <input placeholder="Region" value={form.region} onChange={e=>setForm({...form,region:e.target.value})}/>
      <select value={form.environment} onChange={e=>setForm({...form,environment:e.target.value})}>
        {['Production','Staging','Development'].map(x=><option key={x}>{x}</option>)}
      </select>
      <button className="button button-primary">Add service</button>
    </form>
    <div className="panel"><h2>Service inventory ({items.length})</h2>
      {items.map(x=><article key={x._id} className="stat-card">
        <div><strong>{x.name}</strong><p className="muted">{x.provider} · {x.environment} · {x.region}</p><p>Status: {x.status}</p></div>
        <select value={x.status} onChange={e=>update(x._id,e.target.value)}>
          {['Running','Stopped','Degraded'].map(s=><option key={s}>{s}</option>)}
        </select>
        <button type="button" onClick={()=>remove(x._id)}>Delete</button>
      </article>)}
      {!items.length && <p className="muted">No services recorded yet.</p>}
    </div>
  </section>
}
export default Services
