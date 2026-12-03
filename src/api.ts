import {createDemoEngine,CITIES} from './demo/mock';
/** Local UI preview: independent browser storage, NO network or real authentication. */
const engine=createDemoEngine(async()=>{try{return JSON.parse(localStorage.getItem('rubiks-preview-platform-dashboard')||'null')}catch{return null}},async value=>{localStorage.setItem('rubiks-preview-platform-dashboard',JSON.stringify(value))},'platform');
export const request=engine.request;
export const selectDemoUser=engine.select;
export const resetDemo=engine.reset;
export const cities=CITIES;
export function date(v?:string){return v?new Date(v).toLocaleString('ar-SY',{dateStyle:'medium',timeStyle:'short'}):'—'}
