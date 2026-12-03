import React from 'react';
import{Send}from'lucide-react';
import{date}from'../../api';
import{Field,Overlay}from'../../components/ui/Primitives';

import{usePlatform}from'../../context/PlatformContext';

export default function TicketDialog(){
 const {modal,setModal,tickets,ticketReply,setTicketReply,ticketStatus,setTicketStatus,busy,saveTicket}=usePlatform();
 return <>
  {modal?.kind==='ticket'&&(()=>{const t=tickets.find(x=>x.id===modal.id);return t?<Overlay title="تفاصيل تذكرة الدعم" description={'رقم التذكرة: '+t.id} onClose={()=>setModal(null)} wide><div className="ticket-detail"><div className="ticket-meta"><div><span>المرسل</span><b>{t.sender_name}</b></div><div><span>المصدر</span><b>{t.source==='business'?'شركة':'عميل'}</b></div><div><span>التاريخ</span><b>{date(t.created_at)}</b></div></div><h3>{t.subject}</h3><p className="ticket-body">{t.body}</p><form onSubmit={saveTicket} className="modal-form"><Field label="حالة التذكرة" value={ticketStatus} onChange={setTicketStatus} options={['open','in_progress','closed']}/><p className="status-help">open = مفتوحة · in_progress = قيد المعالجة · closed = مغلقة</p><Field label="الرد على التذكرة" value={ticketReply} onChange={setTicketReply} rows={4} placeholder="اكتبي رد الدعم هنا..."/><div className="modal-actions"><button className="button subtle" type="button" onClick={()=>setModal(null)}>إلغاء</button><button className="button primary" disabled={busy}><Send size={17}/> حفظ الرد والحالة</button></div></form></div></Overlay>:null})()}
</>;
}
