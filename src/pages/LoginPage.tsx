import React from 'react';
import{ArrowRight,Eye}from'lucide-react';
import{selectDemoUser}from'../api';
import logo from '../assets/rubiks-logo.jpg';
import{IconButton,Field}from'../components/ui/Primitives';

import{usePlatform}from'../context/PlatformContext';

export default function LoginPage(){
 const {loading,login,setLogin,passwordVisible,setPasswordVisible,error,busy,refreshSession,attempt,signIn}=usePlatform();
  const loginView=loading?<div className="loading-screen">جارٍ تجهيز المعاينة...</div>:<div className="login-screen"><div className="login-hero"><div className="login-hero-content"><img className="login-logo" src={logo} alt="شعار Rubik’S Energy"/><span className="eyebrow">RUBIK’S ENERGY PLATFORM</span><h1>إدارة المنصة،<br/>بوضوح وثقة.</h1><p>لوحة مركزية لتنظيم الشركات ومتابعة النشاط والإرشادات والدعم، بتجربة هادئة وسريعة.</p><div className="login-hero-foot">إدارة الشركات · الإرشادات · التقارير</div></div><div className="sun-orbit orbit-1"/><div className="sun-orbit orbit-2"/></div><div className="login-pane"><form onSubmit={signIn} className="login-form"><div className="login-mark"><img src={logo} alt="Rubik’S Energy"/><span>Rubik’S Energy</span></div><span className="section-kicker">لوحة إدارة المنصة</span><h2>أهلًا بعودتك</h2><p>أدخلي رقم الموبايل وكلمة المرور للدخول إلى لوحة المالك.</p><Field label="رقم الموبايل" value={login.phone} onChange={v=>setLogin({...login,phone:v})} type="tel" placeholder="+963 …" required/><label className="form-field"><span>كلمة المرور <b>*</b></span><div className="password-field"><input required type={passwordVisible?'text':'password'} value={login.password} onChange={e=>setLogin({...login,password:e.target.value})} autoComplete="current-password" placeholder="أدخلي كلمة المرور"/><IconButton icon={Eye} label={passwordVisible?'إخفاء':'إظهار'} onClick={()=>setPasswordVisible(x=>!x)}/></div></label>{error&&<div className="feedback error">{error}</div>}<button disabled={busy} className="button primary login-submit">تسجيل الدخول <ArrowRight size={17}/></button><div className="preview-separator">للاطلاع على الواجهة بدون Backend</div><button type="button" className="button subtle preview-button" onClick={()=>void attempt(async()=>{await selectDemoUser('platform-owner');await refreshSession()})}>فتح معاينة لوحة مالك المنصة</button><span className="preview-disclaimer">وضع تصميم محلي؛ لا يُستخدم للتحقق من الهوية أو حماية بيانات حقيقية.</span></form></div></div>;
 return loginView;
}
