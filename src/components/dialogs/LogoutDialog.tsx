import React from 'react';


import{Overlay}from'../../components/ui/Primitives';

import{usePlatform}from'../../context/PlatformContext';

export default function LogoutDialog(){
 const {modal,setModal,busy,logout}=usePlatform();
 return <>
  {modal?.kind==='logout'&&<Overlay title="تسجيل الخروج" description="هل تريدين إنهاء جلسة المعاينة الحالية؟" onClose={()=>setModal(null)}><div className="modal-actions vertical"><button className="button danger" disabled={busy} onClick={logout}>نعم، تسجيل الخروج</button><button className="button subtle" onClick={()=>setModal(null)}>إلغاء</button></div></Overlay>}
</>;
}
