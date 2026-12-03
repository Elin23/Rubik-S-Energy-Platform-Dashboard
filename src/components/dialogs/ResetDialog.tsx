import React from 'react';
import{AlertTriangle}from'lucide-react';

import{Overlay}from'../../components/ui/Primitives';

import{usePlatform}from'../../context/PlatformContext';

export default function ResetDialog(){
 const {modal,setModal,busy,reset}=usePlatform();
 return <>
  {modal?.kind==='reset'&&<Overlay title="إعادة ضبط بيانات المعاينة" description="هذا الإجراء لا يمكن التراجع عنه داخل النسخة التجريبية." onClose={()=>setModal(null)}><div className="confirm-content"><AlertTriangle size={30}/><p>ستُحذف التعديلات المحلية التي أجريتها على الشركات والإرشادات والتذاكر، وتعود بيانات المعاينة الأصلية.</p></div><div className="modal-actions vertical"><button className="button danger" disabled={busy} onClick={reset}>نعم، إعادة ضبط البيانات</button><button className="button subtle" onClick={()=>setModal(null)}>إلغاء</button></div></Overlay>}
</>;
}
