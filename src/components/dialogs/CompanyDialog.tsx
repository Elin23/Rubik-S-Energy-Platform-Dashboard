import React from 'react';
import{ShieldCheck}from'lucide-react';
import{cities}from'../../api';
import{Field,Overlay}from'../../components/ui/Primitives';

import{usePlatform}from'../../context/PlatformContext';

export default function CompanyDialog(){
 const {modal,setModal,ownerPhone,companyForm,setCompanyForm,city,busy,saveCompany}=usePlatform();
 return <>
  {modal?.kind==='company'&&<Overlay title={modal.id?'تعديل بيانات الشركة':'إضافة شركة جديدة'} description={modal.id?'عدّلي بيانات الشركة ومالكها ثم احفظي التغييرات.':'أضيفي البيانات الأساسية. ستظهر الشركة مبدئيًا بحالة انتظار التفعيل.'} onClose={()=>setModal(null)} wide><form onSubmit={saveCompany} className="modal-form"><div className="form-section-title">بيانات الشركة</div><div className="form-grid"><Field label="اسم الشركة" value={companyForm.name} onChange={v=>setCompanyForm({...companyForm,name:v})} required minLength={3}/><Field label="المحافظة السورية" value={companyForm.city} onChange={v=>setCompanyForm({...companyForm,city:v})} options={cities}/><Field label="رقم هاتف الشركة" value={companyForm.phone} onChange={v=>setCompanyForm({...companyForm,phone:v})} type="tel" placeholder="+963 …" required/></div><Field label="نبذة مختصرة" value={companyForm.description} onChange={v=>setCompanyForm({...companyForm,description:v})} rows={3}/><div className="form-section-title">مالك الشركة</div><div className="form-grid two"><Field label="اسم المالك" value={companyForm.ownerName} onChange={v=>setCompanyForm({...companyForm,ownerName:v})} required/><Field label="رقم موبايل المالك" value={companyForm.ownerPhone} onChange={v=>setCompanyForm({...companyForm,ownerPhone:v})} type="tel" placeholder="+963 …" required/></div><div className="form-note"><ShieldCheck size={18}/>هذه بيانات معاينة. تسجيل الدخول الحقيقي للمالك وكلمات المرور سيُنفّذ لاحقًا ضمن Backend.</div><div className="modal-actions"><button type="button" className="button subtle" onClick={()=>setModal(null)}>إلغاء</button><button className="button primary" disabled={busy}>{modal.id?'حفظ التعديلات':'إضافة الشركة'}</button></div></form></Overlay>}
</>;
}
