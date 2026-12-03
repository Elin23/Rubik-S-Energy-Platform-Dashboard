/** UI PREVIEW ONLY. No authentication, security, or backend. */
export const CITIES=['دمشق','ريف دمشق','حلب','حمص','حماة','اللاذقية','طرطوس','إدلب','دير الزور','الرقة','الحسكة','درعا','السويداء','القنيطرة'];
const stamp=(days=0)=>new Date(Date.now()+days*86400000).toISOString();
const uid=()=>`demo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
export const initial={
 companies:[
  {id:'co-a',name:'الهادي للطاقة الشمسية',city:'دمشق',phone:'+963944000111',whatsapp:'+963944000111',description:'تصميم وتركيب وصيانة منظومات الطاقة الشمسية المنزلية والتجارية.',status:'active',ownerName:'فراس الهادي',ownerPhone:'+963944000222'},
  {id:'co-b',name:'شمس المستقبل',city:'حلب',phone:'+963944000333',whatsapp:'+963944000333',description:'ألواح شمسية وبطاريات ليثيوم وحلول طاقة للمؤسسات والمنازل.',status:'active',ownerName:'مها سعد',ownerPhone:'+963944000444'},
  {id:'co-c',name:'نور الساحل للطاقة',city:'اللاذقية',phone:'+963944000555',whatsapp:'+963944000555',description:'أنظمة طاقة هجينة وخدمات المتابعة والصيانة.',status:'active',ownerName:'هاني خالد',ownerPhone:'+963944000666'}
 ],
 users:[
  {id:'customer-free',name:'سارة أحمد',full_name:'سارة أحمد',phone:'+963955000111',address:'دمشق',role:'customer',companyId:null},
  {id:'customer-linked',name:'أحمد سامر',full_name:'أحمد سامر',phone:'+963955111222',address:'دمشق - المزة',role:'customer',companyId:'co-a'},
  {id:'customer-other',name:'ريم خالد',full_name:'ريم خالد',phone:'+963955222333',address:'حلب',role:'customer',companyId:'co-b'},
  {id:'platform-owner',name:'مالكة Rubik’S Energy',full_name:'مالكة Rubik’S Energy',phone:'+963944999000',role:'platform_owner',companyId:null},
  {id:'owner-a',name:'فراس الهادي',full_name:'فراس الهادي',phone:'+963944000222',role:'company_owner',companyId:'co-a'},
  {id:'admin-a',name:'ليلى محمود',full_name:'ليلى محمود',phone:'+963944000223',role:'company_admin',companyId:'co-a'}
 ],
 memberships:[
  {id:'m-a',userId:'customer-linked',companyId:'co-a',status:'active',joined_at:stamp(-12),requested_at:stamp(-15)},
  {id:'m-b',userId:'customer-other',companyId:'co-b',status:'active',joined_at:stamp(-20),requested_at:stamp(-24)},
  {id:'m-pending',userId:'customer-free',companyId:'co-a',status:'pending',joined_at:null,requested_at:stamp(-1)}
 ],
 attempts:[
  {id:'a1',userId:'customer-linked',companyId:'co-a',channel:'whatsapp',source:'ملف الشركة',clicked_at:stamp(-19)},
  {id:'a2',userId:'customer-linked',companyId:'co-a',channel:'phone',source:'ملف الشركة',clicked_at:stamp(-16)},
  {id:'a3',userId:'customer-free',companyId:'co-a',channel:'whatsapp',source:'ملف الشركة',clicked_at:stamp(-2)},
  {id:'a4',userId:'customer-other',companyId:'co-b',channel:'whatsapp',source:'دليل الشركات',clicked_at:stamp(-26)}
 ],
 products:[
  {id:'p1',company_id:'co-a',name:'لوح JA Solar 585W',category:'ألواح شمسية',price:89,currency:'USD'},
  {id:'p2',company_id:'co-a',name:'إنفرتر Growatt 6kW',category:'إنفرترات',price:1160,currency:'USD'},
  {id:'p3',company_id:'co-a',name:'بطارية Dyness 5kWh',category:'بطاريات',price:820,currency:'USD'},
  {id:'p4',company_id:'co-b',name:'لوح LONGi 600W',category:'ألواح شمسية',price:95,currency:'USD'},
  {id:'p5',company_id:'co-b',name:'إنفرتر Deye Hybrid',category:'إنفرترات',price:1490,currency:'USD'},
  {id:'p6',company_id:'co-c',name:'بطارية ليثيوم 10kWh',category:'بطاريات',price:1670,currency:'USD'}
 ],
 content:[
  {id:'ct1',company_id:'co-a',kind:'project',title:'تركيب منظومة منزلية',body:'مشروع منظومة طاقة شمسية بقدرة 6 كيلوواط لمنزل سكني.'},
  {id:'ct2',company_id:'co-a',kind:'offer',title:'فحص دوري للمنظومات',body:'عرض توضيحي على خدمات الفحص والمتابعة.'},
  {id:'ct3',company_id:'co-b',kind:'news',title:'أنظمة الطاقة الهجينة',body:'مقال توضيحي حول مزايا الحلول الهجينة.'}
 ],
 guides:[
  {id:'g1',title:'أساسيات منظومة الطاقة الشمسية',category:'أساسيات الطاقة الشمسية',summary:'تعرف على دور اللوح والإنفرتر والبطارية.',body:'تولد الألواح الشمسية تيارًا مستمرًا، ويحوّله الإنفرتر بحسب نوع المنظومة إلى تيار مناسب للاستخدام. تختلف وظيفة البطاريات بحسب نوع النظام. استشر فنيًا مختصًا عند اختيار المكونات أو إجراء تغييرات كهربائية.',source_url:'https://www.energy.gov/eere/solar/solar-energy-technologies-office',published:true,updated_at:stamp(-5)},
  {id:'g2',title:'متى أحتاج إلى فحص المنظومة؟',category:'السلامة والتحذيرات',summary:'تعرف على إشارات تستدعي فحصًا مهنيًا.',body:'عند ظهور رائحة احتراق أو صوت غير طبيعي أو تحذيرات متكررة، ابتعد عن المكونات ولا تحاول فتح الأجهزة أو لمس التوصيلات. تواصل مع جهة فنية مؤهلة واتبع تعليمات الشركة المصنعة.',source_url:'https://www.energy.gov/cmei/femp/life-cycle-photovoltaic-systems-operate-and-maintain-existing-photovoltaic-system',published:true,updated_at:stamp(-2)},
  {id:'g3',title:'فهم تنظيف الألواح بأمان',category:'العناية والتنظيف الآمن',summary:'الاهتمام بالصيانة دون تعريض نفسك للخطر.',body:'قبل التفكير بالتنظيف، اتبع تعليمات الشركة المصنعة وتعليمات السلامة الخاصة بموقع التركيب. لا تصعد إلى السطح أو تلامس معدات كهربائية إذا كانت هناك مخاطر؛ اطلب خدمة مهنية.',source_url:'',published:true,updated_at:stamp(-1)}
 ],
 tickets:[
  {id:'t1',submitted_by:'customer-linked',company_id:'co-a',source:'customer',subject:'استفسار عن إشعار الصيانة',body:'أرغب بمعرفة موعد الصيانة القادم لمنظومتي.',status:'open',response:'',created_at:stamp(-2)},
  {id:'t2',submitted_by:'owner-a',company_id:'co-a',source:'business',subject:'طلب مساعدة بإدارة العملاء',body:'كيف يمكن متابعة طلبات الانضمام الجديدة؟',status:'in_progress',response:'سيتم متابعة الطلب مع فريق الشركة.',created_at:stamp(-3)}
 ],
 audits:[{id:'au1',company_id:'co-a',actor:'فراس الهادي',action:'update',entity_type:'منتج',before_value:{price:85},after_value:{price:89},created_at:stamp(-4)}],
 ownerWhatsapp:''
};
export type DemoState=typeof initial & { [key:string]:any };
export function createDemoEngine(read:()=>Promise<any>,write:(value:any)=>Promise<void>,identity:'platform'|'business'|'mobile'){
 let data:DemoState=JSON.parse(JSON.stringify(initial));
 let sessionId:string|null=null;
 let ready:Promise<void>|null=null;
 const start=()=>ready ||= (async()=>{try{const saved=await read();if(saved&&saved.companies){data={...data,...saved,users:[...initial.users,...(saved.users||[]).filter((x:any)=>!initial.users.some(u=>u.id===x.id))]};sessionId=saved.sessionId||null;}}catch(e){console.warn('Preview storage fallback',e)}})();
 const persist=async()=>{await write({...data,sessionId})};
 const user=()=>data.users.find((u:any)=>u.id===sessionId)||null;
 const requireUser=()=>{const current=user();if(!current)throw Error('يرجى تسجيل الدخول أولًا');return current;};
 const membership=(uId:string)=>data.memberships.find((m:any)=>m.userId===uId&&m.status==='active');
 const company=()=>user()?.companyId||'co-a';
 const audit=(before:any,after:any,type:string)=>data.audits.unshift({id:uid(),company_id:company(),actor:user()?.name||'معاينة',action:'update',entity_type:type,before_value:before,after_value:after,created_at:stamp()});
 async function request(path:string,method='GET',body:any={}):Promise<any>{
  await start();
  const url=path.split('?');const pathname=url[0];const cityFilter=url[1]?.startsWith('city=')?decodeURIComponent(url[1].slice(5)):'';
  const out=async(value:any,mutate=false)=>{if(mutate)await persist();return value};
  if(pathname==='/auth/me'){if(!user())throw Error('لا يوجد مستخدم في وضع المعاينة');return {user:user()}}
  if(pathname==='/auth/logout'){sessionId=null;return out({ok:true},true)}
  if(pathname==='/auth/activate')return {ok:true};
  if(pathname==='/auth/login'){
   const byPhone=data.users.find((u:any)=>u.phone===body.phone);
   const chosen=byPhone || data.users.find((u:any)=>u.id=== (identity==='platform'?'platform-owner':identity==='business'?'owner-a':'customer-free'));
   if(!chosen)throw Error('لا يوجد حساب متاح للمعاينة');
   if(identity==='platform'&&chosen.role!=='platform_owner')throw Error('هذا الحساب ليس مالك المنصة');
   if(identity==='business'&&!['company_owner','company_admin'].includes(chosen.role))throw Error('هذا الحساب ليس من موظفي الشركات');
   if(identity==='mobile'&&chosen.role!=='customer')throw Error('استخدمي حساب عميل للمعاينة');
   sessionId=chosen.id;return out({user:chosen,accessToken:'PREVIEW_ONLY_NO_AUTH'},true)
  }
  if(pathname==='/auth/register'){
   if((body.password||'').length<15)throw Error('للمعاينة: كلمة المرور يجب أن تتكون من 15 حرفًا على الأقل. لا تُحفظ في هذا الوضع.');
   const person={id:uid(),name:body.name||'عميل جديد',full_name:body.name||'عميل جديد',phone:body.phone||'',address:body.address||'',role:'customer',companyId:null};
   data.users.push(person);sessionId=person.id;return out({user:person,accessToken:'PREVIEW_ONLY_NO_AUTH'},true)
  }
  if(pathname==='/public/settings')return {ownerWhatsapp:data.ownerWhatsapp};
  if(pathname==='/public/companies')return {companies:data.companies.filter((c:any)=>c.status==='active'&&(!cityFilter||c.city===cityFilter))};
  if(pathname.startsWith('/public/companies/')){
   const id=pathname.split('/').pop();const c=data.companies.find((co:any)=>co.id===id);
   if(!c)throw Error('الشركة غير موجودة');return {company:c,products:data.products.filter((p:any)=>p.company_id===id),content:data.content.filter((p:any)=>p.company_id===id)}
  }
  if(pathname==='/public/guides')return {guides:data.guides.filter((g:any)=>g.published)};
  if(pathname==='/customer/overview'){
   const m=membership(requireUser().id);if(!m)return {linked:false,system:null,visits:[],cleaning:[]};
   return {linked:true,company:data.companies.find((c:any)=>c.id===m.companyId),system:{id:'sys-preview',name:'منظومة شمسية منزلية 6 كيلوواط',description:'ألواح JA Solar، إنفرتر Growatt، وبطارية تخزين'},visits:[{id:'visit-demo',scheduled_at:stamp(14),status:'مجدولة',note:'فحص دوري للمنظومة'}],cleaning:(data.cleaning||[]).filter((c:any)=>c.userId===user()?.id)};
  }
  if(pathname==='/customer/memberships/request'&&method==='POST'){
   const existing=data.memberships.find((m:any)=>m.userId===requireUser().id&&m.companyId===body.companyId);
   if(existing){existing.status='pending';existing.joined_at=null}else data.memberships.push({id:uid(),userId:requireUser().id,companyId:body.companyId,status:'pending',joined_at:null,requested_at:stamp()});
   return out({status:'pending'},true);
  }
  if(pathname==='/customer/contact-attempts'&&method==='POST'){
   data.attempts.unshift({id:uid(),userId:requireUser().id,companyId:body.companyId,channel:body.channel,source:body.source||'ملف الشركة',clicked_at:stamp()});return out({notice:'محاولة فتح قناة التواصل فقط'},true)
  }
  if(pathname==='/customer/cleaning'&&method==='POST'){
   data.cleaning||=[];data.cleaning.unshift({id:uid(),userId:requireUser().id,kind:body.kind,performed_at:stamp()});return out({ok:true},true)
  }
  if(pathname==='/support/tickets'&&method==='POST'){
   data.tickets.unshift({id:uid(),submitted_by:requireUser().id,company_id:requireUser().companyId||'',source:identity==='business'?'business':'customer',subject:body.subject,body:body.body,status:'open',response:'',created_at:stamp()});return out({ok:true},true)
  }
  if(pathname==='/support/mine')return {tickets:data.tickets.filter((t:any)=>t.submitted_by===user()?.id)};
  if(pathname==='/platform/summary')return {summary:{active_companies:data.companies.filter((c:any)=>c.status==='active').length,customers:data.users.filter((u:any)=>u.role==='customer').length,active_memberships:data.memberships.filter((m:any)=>m.status==='active').length,contact_attempts:data.attempts.length,open_tickets:data.tickets.filter((t:any)=>t.status!=='closed').length}};
  if(pathname==='/platform/companies'){
   if(method==='POST'){
    const c={id:uid(),name:body.name,city:body.city,phone:body.phone,whatsapp:body.phone,description:body.description||'',status:'pending',ownerName:body.ownerName,ownerPhone:body.ownerPhone};data.companies.unshift(c);
    data.users.push({id:uid(),name:body.ownerName,full_name:body.ownerName,phone:body.ownerPhone,role:'company_owner',companyId:c.id});
    return out({company:c},true);
   }
   return {companies:data.companies.map((c:any)=>({...c,customers:data.memberships.filter((m:any)=>m.companyId===c.id&&m.status==='active').length,attempts:data.attempts.filter((a:any)=>a.companyId===c.id).length}))}
  }
  if(/^\/platform\/companies\/[^/]+$/.test(pathname)&&method==='PATCH'){
   const id=pathname.split('/')[3];const c=data.companies.find((x:any)=>x.id===id);
   if(!c)throw Error('الشركة غير موجودة');
   Object.assign(c,{name:body.name||c.name,city:body.city||c.city,phone:body.phone||c.phone,whatsapp:body.whatsapp||body.phone||c.whatsapp,description:body.description??c.description,ownerName:body.ownerName||c.ownerName,ownerPhone:body.ownerPhone||c.ownerPhone});
   const owner=data.users.find((u:any)=>u.companyId===id&&u.role==='company_owner');
   if(owner){owner.name=c.ownerName;owner.full_name=c.ownerName;owner.phone=c.ownerPhone}
   return out({company:c},true);
  }
  if(/^\/platform\/companies\/[^/]+\/status$/.test(pathname)&&method==='PATCH'){
   const id=pathname.split('/')[3];const c=data.companies.find((x:any)=>x.id===id);if(!c)throw Error('الشركة غير موجودة');c.status=body.status;return out({company:c},true)
  }
  if(pathname==='/platform/conversions'){
   const records:any[]=[];
   data.memberships.filter((m:any)=>m.status==='active').forEach((m:any)=>{
    const co=data.companies.find((c:any)=>c.id===m.companyId);const person=data.users.find((u:any)=>u.id===m.userId);
    const attempts=data.attempts.filter((a:any)=>a.companyId===m.companyId&&a.userId===m.userId&&a.clicked_at<m.joined_at);
    if(co&&person&&attempts.length)records.push({company_id:co.id,user_id:person.id,company_name:co.name,customer_name:person.name,phone:person.phone,first_contact_at:[...attempts].sort((a,b)=>a.clicked_at.localeCompare(b.clicked_at))[0].clicked_at,joined_at:m.joined_at,attempts:attempts.length,channels:[...new Set(attempts.map((a:any)=>a.channel))].join(', ')})
   });return {conversions:records};
  }
  if(pathname==='/platform/guides'){
   if(method==='POST'){
    const g={id:uid(),title:body.title,category:body.category,summary:body.summary,body:body.body,source_url:body.sourceUrl,published:!!body.published,updated_at:stamp()};data.guides.unshift(g);return out({guide:g},true)
   }return {guides:data.guides};
  }
  if(/^\/platform\/guides\/[^/]+$/.test(pathname)&&method==='DELETE'){
   const id=pathname.split('/')[3];data.guides=data.guides.filter((g:any)=>g.id!==id);return out({ok:true},true);
  }
  if(/^\/platform\/guides\/[^/]+$/.test(pathname)&&method==='PATCH'){
   const g=data.guides.find((x:any)=>x.id===pathname.split('/')[3]);if(!g)throw Error('الإرشاد غير موجود');Object.assign(g,{...body,source_url:body.sourceUrl,updated_at:stamp()});return out({guide:g},true)
  }
  if(pathname==='/platform/settings')return {settings:{owner_whatsapp:data.ownerWhatsapp}};
  if(pathname==='/platform/settings/owner-whatsapp'&&method==='PUT'){data.ownerWhatsapp=body.phone;return out({ok:true},true)}
  if(pathname==='/platform/support')return {tickets:data.tickets.map((t:any)=>({...t,sender_name:data.users.find((u:any)=>u.id===t.submitted_by)?.name||'مستخدم',company_name:data.companies.find((c:any)=>c.id===t.company_id)?.name||''}))};
  if(/^\/platform\/support\/[^/]+$/.test(pathname)&&method==='PATCH'){
   const t=data.tickets.find((x:any)=>x.id===pathname.split('/')[3]);if(!t)throw Error('التذكرة غير موجودة');Object.assign(t,body);return out({ticket:t},true)
  }
  const companyId=company();
  if(pathname==='/business/summary')return {summary:{customers:data.memberships.filter((m:any)=>m.companyId===companyId&&m.status==='active').length,products:data.products.filter((p:any)=>p.company_id===companyId).length,systems:1,contact_attempts:data.attempts.filter((a:any)=>a.companyId===companyId).length}};
  if(pathname==='/business/customers')return {customers:data.memberships.filter((m:any)=>m.companyId===companyId).map((m:any)=>({...m,full_name:data.users.find((u:any)=>u.id===m.userId)?.name||'عميل',phone:data.users.find((u:any)=>u.id===m.userId)?.phone||''}))};
  if(/^\/business\/memberships\/[^/]+\/accept$/.test(pathname)&&method==='POST'){
   const m=data.memberships.find((x:any)=>x.id===pathname.split('/')[3]);if(!m)throw Error('الطلب غير موجود');m.status='active';m.joined_at=stamp();audit({status:'pending'},{status:'active'},'عضوية عميل');return out({membership:m},true)
  }
  if(pathname==='/business/products'){
   if(method==='POST'){
    const p={id:uid(),company_id:companyId,name:body.name,category:body.category,price:Number(body.price),currency:body.currency};data.products.unshift(p);audit(null,{name:p.name,price:p.price},'منتج');return out({product:p},true)
   }return {products:data.products.filter((p:any)=>p.company_id===companyId)};
  }
  if(/^\/business\/products\/[^/]+$/.test(pathname)&&method==='PATCH'){
   const p=data.products.find((x:any)=>x.id===pathname.split('/')[3]&&x.company_id===companyId);if(!p)throw Error('المنتج غير موجود');const old={name:p.name,price:p.price};Object.assign(p,{...body,price:Number(body.price)});audit(old,{name:p.name,price:p.price},'منتج');return out({product:p},true)
  }
  if(pathname==='/business/audit')return {audits:data.audits.filter((a:any)=>a.company_id===companyId)};
  if(pathname==='/business/contact-attempts')return {attempts:data.attempts.filter((a:any)=>a.companyId===companyId).map((a:any)=>({...a,name:data.users.find((u:any)=>u.id===a.userId)?.name||'عميل',phone:data.users.find((u:any)=>u.id===a.userId)?.phone||''}))};
  if(pathname==='/business/staff'){
   if(method==='POST'){
    const s={id:uid(),full_name:body.name,name:body.name,phone:body.phone,role:'company_admin',companyId:companyId};data.users.push(s);return out({staff:s,activationToken:'DEMO-INVITATION-NOT-VALID'},true)
   }return {staff:data.users.filter((s:any)=>s.companyId===companyId&&['company_owner','company_admin'].includes(s.role))};
  }
  if(pathname==='/business/support')return {tickets:data.tickets.filter((t:any)=>t.company_id===companyId&&t.source==='business')};
  throw Error(`مسار تجريبي غير مدعوم: ${pathname}`);
 }
 return {request,reset:async()=>{data=JSON.parse(JSON.stringify(initial));sessionId=null;await persist()},select:async(id:string)=>{await start();sessionId=id;await persist()},getUser:()=>user()};
}
