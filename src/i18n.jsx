import React,{createContext,useContext,useState,useEffect} from 'react';
import {dictionary} from './translations';
const Locale=createContext(null);
export function LanguageProvider({children}){
 const [language,setLanguage]=useState(()=>{try{const stored=localStorage.getItem('lf-language');return ['ru','uz'].includes(stored)?stored:'en';}catch{return 'en';}});
 useEffect(()=>{document.documentElement.lang=language;try{localStorage.setItem('lf-language',language);}catch{}},[language]);
 function t(text){return dictionary[text]?.[language] ?? text;}
 return <Locale.Provider value={{language,setLanguage,t}}>{children}</Locale.Provider>;
}
export function useTranslation(){return useContext(Locale);}
