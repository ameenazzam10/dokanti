import React, { useState } from 'react'

export default function Checkout({ cart = [], onDone = () => {}, onBack = () => {} }){

  const [form, setForm] = useState({ name:'', email:'', address:'', building:'', street:'' })
  const [sending, setSending] = useState(false)
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0)

  function handleChange(e){ setForm(f=> ({...f, [e.target.name]: e.target.value})) }

  async function handleSubmit(e){
    e.preventDefault()
    if(cart.length===0){ alert('السلة فارغة'); return }
    setSending(true)
    await new Promise(r=> setTimeout(r, 900))
    setSending(false)
    alert(`تم استلام الطلب — شكراً ${form.name || 'العميل'}!\nالإجمالي: ${total.toFixed(2)} دينار`)
    if(onDone) onDone()
  }

  return (
    <div style={{marginTop:20}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:16}}>
        <form onSubmit={handleSubmit} style={{background:'#fff', padding:12, borderRadius:12}}>
          <button 
  type="button"
  onClick={onBack}
  style={{
    background: "white",
    border: "1px solid #e6eefc",
    padding: "10px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    flexDirection: "row-reverse",
    boxShadow: "0 4px 10px rgba(30,144,255,0.06)",
    marginBottom: "20px"
  }}
>
  ➤
</button>


          <h3>معلومات الطلب</h3>
          <div style={{display:'grid', gap:8}}>
            <input className="input" name="name" placeholder="الاسم" value={form.name} onChange={handleChange} required />
            <input className="input" name="email" placeholder="البريد الإلكتروني" value={form.email} onChange={handleChange} required />
            <input className="input" name="address" placeholder="العنوان" value={form.address} onChange={handleChange} required />
            <div className="form-row">
              <input className="input" name="building" placeholder="رقم البناية" value={form.building} onChange={handleChange} required />
              <input className="input" name="street" placeholder="اسم الشارع" value={form.street} onChange={handleChange} required />
            </div>
            <div style={{display:'flex', gap:8, marginTop:8}}>
              <button className="btn btn-primary" type="submit" disabled={sending}>{sending ? 'جاري الإرسال...' : 'تأكيد الطلب'}</button>
              <button className="btn btn-ghost" type="button" onClick={()=> { setForm({name:'',email:'',address:'',building:'',street:''}) }}>مسح</button>
            </div>
          </div>
        </form>

        <aside className="sidebar">
          <h4>ملخص الطلب</h4>
          {cart.length===0 ? <p>Empty</p> : (
            <>
              <ul style={{paddingLeft:16}}>
                {cart.map(i=> <li key={i.id} style={{marginBottom:6}}>{i.name} × {i.qty} — {(i.price * i.qty).toFixed(2)} دينار</li>)}
              </ul>
              <div style={{display:'flex', justifyContent:'space-between', fontWeight:800, marginTop:8}}>
                <div>الإجمالي</div><div>{total.toFixed(2)} دينار</div>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}
