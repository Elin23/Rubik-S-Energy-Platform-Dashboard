import React from 'react';
import{Search,Edit3,Trash2}from'lucide-react';
import{date}from'../api';
import{StateBadge,IconButton,Empty,Table}from'../components/ui/Primitives';

import{usePlatform}from'../context/PlatformContext';

export default function GuidesPage(){
 const {page,setModal,summary,guides,guideQuery,setGuideQuery,guideFilter,setGuideFilter,filteredGuides,openGuide}=usePlatform();
 return <>  {page==='guides'&&<section className="surface list-surface"><div className="toolbar"><div className="search-box"><Search size={18}/><input placeholder="بحث في الإرشادات..." value={guideQuery} onChange={e=>setGuideQuery(e.target.value)}/></div><div className="toolbar-filters"><label><select aria-label="حالة النشر" value={guideFilter} onChange={e=>setGuideFilter(e.target.value)}><option value="الكل">جميع الحالات</option><option value="published">منشور</option><option value="draft">مسودة</option></select></label></div></div><div className="desktop-table"><Table columns={['العنوان','التصنيف','الحالة','آخر تعديل','الإجراءات']}>{filteredGuides.map(g=><tr key={g.id}><td className="guide-title-cell"><strong>{g.title}</strong><small className="table-secondary">{g.summary}</small></td><td>{g.category}</td><td><StateBadge status={g.published?'published':'draft'}/></td><td>{date(g.updated_at)}</td><td><div className="action-cluster"><IconButton icon={Edit3} label="تحرير" onClick={()=>openGuide(g.id)}/><IconButton icon={Trash2} label="حذف" onClick={()=>setModal({kind:'guide-delete',id:g.id})}/></div></td></tr>)}</Table></div><div className="mobile-records">{filteredGuides.map(g=><div className="mobile-record" key={g.id}><div><strong>{g.title}</strong><StateBadge status={g.published?'published':'draft'}/></div><p>{g.category}</p><small>{g.summary}</small><div className="record-actions"><button onClick={()=>openGuide(g.id)}>تحرير</button><button onClick={()=>setModal({kind:'guide-delete',id:g.id})}>حذف</button></div></div>)}</div>{!filteredGuides.length&&<Empty title="لا توجد إرشادات مطابقة" description="أضيفي إرشادًا جديدًا أو غيري الفلتر."/>}<div className="table-footer-label">{filteredGuides.length} إرشادات</div></section>}</>;
}
