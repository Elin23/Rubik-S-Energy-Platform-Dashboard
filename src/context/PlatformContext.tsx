import React,{createContext,useContext} from 'react';
import {usePlatformController} from '../hooks/usePlatformController';
export type PlatformContextValue=ReturnType<typeof usePlatformController>;
const C=createContext<PlatformContextValue|null>(null);
export function PlatformProvider({value,children}:{value:PlatformContextValue;children:React.ReactNode}){return <C.Provider value={value}>{children}</C.Provider>}
export function usePlatform(){const ctx=useContext(C);if(!ctx)throw new Error('PlatformProvider missing');return ctx;}
