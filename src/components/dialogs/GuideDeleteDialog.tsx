import React from 'react';
import{Trash2}from'lucide-react';

import{Overlay}from'../../components/ui/Primitives';

import{usePlatform}from'../../context/PlatformContext';

export default function GuideDeleteDialog(){
 const {modal,setModal,busy,removeGuide}=usePlatform();
 return <>
  {modal?.kind==='guide-delete'&&<Overlay title="حذف إرشاد عام" description="تأكيد عملية حذف من بيانات المعاينة" onClose={()=>setModal(null)}><div className="confirm-content"><Trash2 size={28}/><p>سيُزال الإرشاد المحدد من قائمة الإرشادات في هذه الواجهة. هل تريدين المتابعة؟</p></div><div className="modal-actions"><button className="button subtle" onClick={()=>setModal(null)}>إلغاء</button><button className="button danger" disabled={busy} onClick={removeGuide}>حذف الإرشاد</button></div></Overlay>}
</>;
}
