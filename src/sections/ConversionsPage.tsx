import React from 'react';
import{AlertTriangle}from'lucide-react';
import{date}from'../api';
import{Empty,Table}from'../components/ui/Primitives';
import{diffDays}from'../config/platform';
import{usePlatform}from'../context/PlatformContext';

export default function ConversionsPage(){
 const {page,conversions}=usePlatform();
 return <>  {page==='conversions'&&<section className="surface list-surface"><div className="section-head"><div><h2>سجل التواصل السابق للانضمام</h2><p>مطابقة محاولات فتح قنوات التواصل مع عضويات العملاء المقبولة لاحقًا في نفس الشركة.</p></div><span className="small-count">{conversions.length} نتيجة</span></div><div className="desktop-table"><Table columns={['العميل','الشركة','أول محاولة تواصل','تاريخ الانضمام','المدة','عدد المحاولات','القنوات']}>{conversions.map((r:any)=><tr key={r.user_id+'-'+r.company_id}><td><strong>{r.customer_name}</strong><small className="table-secondary" dir="ltr">{r.phone}</small></td><td>{r.company_name}</td><td>{date(r.first_contact_at)}</td><td>{date(r.joined_at)}</td><td>{diffDays(r.first_contact_at,r.joined_at)} يوم</td><td>{r.attempts}</td><td>{String(r.channels).replaceAll('whatsapp','واتساب').replaceAll('phone','اتصال')}</td></tr>)}</Table></div><div className="mobile-records">{conversions.map((r:any)=><div className="mobile-record" key={r.user_id+'-'+r.company_id}><strong>{r.customer_name}</strong><p>{r.company_name}</p><p>محاولة: {date(r.first_contact_at)}</p><p>انضمام: {date(r.joined_at)}</p><small>{r.attempts} محاولات · {diffDays(r.first_contact_at,r.joined_at)} يوم</small></div>)}</div>{!conversions.length&&<Empty title="لا توجد مطابقات بعد" description="ستظهر هنا الحالات التي سبق فيها التواصل تاريخ انضمام العميل للشركة نفسها."/>}<div className="footnote"><AlertTriangle size={17}/>فتح واتساب أو الاتصال لا يعني أن محادثة أو مكالمة تمت بالفعل.</div></section>}</>;
}
