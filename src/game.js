import {reactive,watch,computed} from 'vue'
import modules from './data.js'
export const KEY='secours-v2'
const blank=()=>({mod:null,step:0,picked:null,good:0,scores:{}})
function load(){try{return {...blank(),...JSON.parse(sessionStorage.getItem(KEY))}}catch{return blank()}}
export function useGame(){
 const s=reactive(load())
 watch(s,()=>{try{sessionStorage.setItem(KEY,JSON.stringify(s))}catch{}},{deep:true,flush:'sync'})
 const mod=computed(()=>modules.find(x=>x.id===s.mod))
 const card=computed(()=>mod.value?.cards[s.step])
 const question=computed(()=>mod.value?.quiz[s.step-mod.value.cards.length])
 const total=computed(()=>mod.value?mod.value.cards.length+mod.value.quiz.length:0)
 const done=computed(()=>modules.filter(x=>x.id in s.scores).length)
 const open=id=>Object.assign(s,{mod:id,step:0,picked:null,good:0})
 function pick(i){if(s.picked!==null)return;s.picked=i;if(i===question.value[2])s.good++}
 function next(){if(question.value&&s.picked===null)return;s.picked=null;s.step++;if(s.step===total.value)s.scores[s.mod]=s.good}
 const home=()=>{s.mod=null}
 const reset=()=>Object.assign(s,blank())
 return {s,modules,mod,card,question,total,done,open,pick,next,home,reset}
}
