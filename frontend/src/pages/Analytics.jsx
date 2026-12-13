import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import api from '../services/api'

function Analytics() {
  const [data,setData]=useState([])
  const [error,setError]=useState('')
  useEffect(()=>{
    Promise.all([api.get('/services'),api.get('/incidents'),api.get('/deployments')])
      .then(([s,i,d])=>setData([
        {name:'Services',count:s.data.length},
        {name:'Incidents',count:i.data.length},
        {name:'Deployments',count:d.data.length}
      ]))
      .catch(e=>setError(e.response?.data?.message||'Unable to load analytics'))
  },[])
  return <section><div className="page-heading"><div><p className="eyebrow">Insights</p><h1>Analytics</h1><p className="muted">Counts based on your saved application records.</p></div></div>
    {error&&<p className="form-error">{error}</p>}
    <div className="panel" style={{width:'100%',height:320}}><h2>Operational records</h2>
      <ResponsiveContainer width="100%" height="85%"><BarChart data={data}><XAxis dataKey="name"/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="count" fill="#3978d4"/></BarChart></ResponsiveContainer>
    </div>
  </section>
}
export default Analytics
