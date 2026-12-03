import React from 'react';
import{ShieldCheck}from'lucide-react';

import{Field,Overlay}from'../../components/ui/Primitives';
import{categories}from'../../config/platform';
import{usePlatform}from'../../context/PlatformContext';

export default function GuideDialog(){
 const {modal,setModal,summary,guideForm,setGuideForm,busy,saveGuide}=usePlatform();
 return <>
  {modal?.kind==='guide'&&<Overlay title={modal.id?'تحرير إرشاد عام':'إنشاء إرشاد عام'} description="يصل المحتوى المنشور إلى مكتبة الإرشادات في تطبيق العملاء بعد ربط الخدمات." onClose={()=>setModal(null)} wide><form onSubmit={saveGuide} className="modal-form"><div className="form-grid two"><Field label="العنوان" value={guideForm.title} onChange={v=>setGuideForm({...guideForm,title:v})} required minLength={5}/><Field label="التصنيف" value={guideForm.category} onChange={v=>setGuideForm({...guideForm,category:v})} options={categories}/></div><Field label="الملخص" value={guideForm.summary} onChange={v=>setGuideForm({...guideForm,summary:v})} rows={2} required/><Field label="نص الإرشاد" value={guideForm.body} onChange={v=>setGuideForm({...guideForm,body:v})} rows={7} required/><Field label="رابط المصدر (اختياري)" value={guideForm.sourceUrl} onChange={v=>setGuideForm({...guideForm,sourceUrl:v})} type="url" placeholder="https://…"/><label className="check-line"><input type="checkbox" checked={guideForm.published} onChange={e=>setGuideForm({...guideForm,published:e.target.checked})}/><span>نشر الإرشاد للعامة</span></label><div className="form-note"><ShieldCheck size={18}/>يجب مراجعة المعلومات الفنية وإجراءات السلامة قبل نشرها.</div><div className="modal-actions"><button className="button subtle" type="button" onClick={()=>setModal(null)}>إلغاء</button><button className="button primary" disabled={busy}>حفظ الإرشاد</button></div></form></Overlay>}
</>;
}
