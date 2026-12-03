import React from 'react';
import{RotateCcw}from'lucide-react';

import logo from '../assets/rubiks-logo.jpg';
import{Field}from'../components/ui/Primitives';

import{usePlatform}from'../context/PlatformContext';

export default function SettingsPage(){
 const {page,setModal,ownerPhone,setOwnerPhone,busy,savePhone,reset}=usePlatform();
 return <>  {page==='settings'&&<div className="settings-layout"><section className="surface settings-panel"><div className="section-head"><div><h2>بيانات التواصل</h2><p>يظهر رقم واتساب مالكة المنصة في «حول التطبيق» ورابط طلب انضمام الشركات.</p></div></div><form onSubmit={savePhone} className="settings-form"><Field label="واتساب مالكة المنصة" type="tel" value={ownerPhone} onChange={setOwnerPhone} placeholder="+963…"/><p className="field-help">يُفضّل إدخال الرقم برمز الدولة. لا ترسلي أي رمز خاص أو كلمة مرور عبر واتساب.</p><button className="button primary" disabled={busy}>حفظ التغييرات</button></form></section><section className="surface settings-panel"><div className="section-head"><div><h2>حول لوحة التحكم</h2><p>المعلومات العامة لإدارة المنصة</p></div></div><div className="about-inline"><img src={logo} alt="شعار Rubik’S Energy"/><div><b>Rubik’S Energy</b><p>لوحة مالك المنصة — معاينة محلية</p></div></div><div className="divider"/><div className="settings-form"><h3>بيانات المعاينة</h3><p className="muted-copy">يمكنك إعادة جميع الشركات والإرشادات والتذاكر إلى بياناتها الأصلية. هذه العملية تؤثر على بيانات هذه الواجهة المحلية فقط.</p><button className="button danger-outline" onClick={()=>setModal({kind:'reset'})}><RotateCcw size={17}/> إعادة ضبط بيانات المعاينة</button></div></section></div>}</>;
}
