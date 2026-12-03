import React from 'react';
import{AlertTriangle}from'lucide-react';

import{Overlay}from'../../components/ui/Primitives';

import{usePlatform}from'../../context/PlatformContext';

export default function CompanyStatusDialog(){
 const {modal,setModal,busy,updateCompanyStatus}=usePlatform();
 return <>
  {modal?.kind==='company-status'&&<Overlay title={modal.status==='suspended'?'تعليق حساب الشركة':'تفعيل حساب الشركة'} description="تأكيد تغيير حالة الشركة" onClose={()=>setModal(null)}><div className="confirm-content"><AlertTriangle size={30}/><p>{modal.status==='suspended'?'هل تريدين تعليق الشركة؟ لن تُحذف بياناتها، ولكن ستتغير حالتها داخل المعاينة.':'هل تريدين تفعيل الشركة وجعل حالتها نشطة؟'}</p></div><div className="modal-actions stacked-mobile"><button className="button subtle" onClick={()=>setModal(null)}>إلغاء</button><button className={'button '+(modal.status==='suspended'?'danger':'primary')} disabled={busy} onClick={updateCompanyStatus}>{modal.status==='suspended'?'نعم، تعليق الشركة':'تأكيد التفعيل'}</button></div></Overlay>}
</>;
}
