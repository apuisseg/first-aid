<script setup>
import {ref,onUnmounted} from 'vue'
import {useGame} from './game.js'
const {s,modules,mod,card,question,total,done,open,pick,next,home,reset}=useGame()
const beating=ref(false);let t,ctx
function stop(){beating.value=false;clearInterval(t)}
function metronome(){
 if(beating.value)return stop()
 beating.value=true
 const A=window.AudioContext;ctx??=A&&new A()
 t=setInterval(()=>{if(!ctx)return;const o=ctx.createOscillator();o.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.05)},60000/110)
}
onUnmounted(stop)
</script>
<template>
<header><b>Les gestes qui sauvent</b><a href="tel:112">Urgence : 112</a></header>
<main v-if="!mod">
 <h1>Et si c’était à vous d’agir ?</h1>
 <p>{{modules.length}} missions courtes : on apprend le geste, puis on le joue.</p>
 <progress :value="done" :max="modules.length" aria-label="Missions terminées"></progress>
 <p>{{done}} / {{modules.length}} missions terminées</p>
 <p v-if="done===modules.length" class="box">Bravo, parcours terminé. Pour pratiquer sur mannequin, inscrivez-vous à une formation PSC.</p>
 <ol><li v-for="m in modules" :key="m.id"><button class="row" @click="open(m.id)"><span aria-hidden="true">{{m.icon}}</span><b>{{m.title}}</b><small v-if="m.id in s.scores">✓ {{s.scores[m.id]}}/{{m.quiz.length}}</small></button></li></ol>
 <button class="link" @click="reset">Recommencer à zéro</button>
 <p><small>Initiation : elle ne remplace ni une formation certifiante ni les consignes du 15.</small></p>
</main>
<main v-else>
 <button class="link" @click="stop();home()">Retour aux missions</button>
 <h2>{{mod.icon}} {{mod.title}}</h2>
 <progress :value="s.step" :max="total" aria-label="Avancement"></progress>
 <section v-if="card">
  <h3>{{card[0]}}</h3><ul><li v-for="p in card[1]" :key="p">{{p}}</li></ul>
  <button v-if="card[0]==='Masser'" class="beat" :class="{on:beating}" @click="metronome">{{beating?'Arrêter':'Lancer'}} le métronome (110/min)</button>
  <button class="go" @click="stop();next()">Continuer</button>
 </section>
 <section v-else-if="question">
  <h3>{{question[0]}}</h3>
  <button v-for="(o,i) in question[1]" :key="o" class="row opt" :class="s.picked!==null&&(i===question[2]?'ok':i===s.picked?'ko':'')" :disabled="s.picked!==null" @click="pick(i)">{{o}}</button>
  <div v-if="s.picked!==null" role="status" class="box"><b>{{s.picked===question[2]?'Bien joué.':'Pas tout à fait.'}}</b> {{question[3]}}</div>
  <button v-if="s.picked!==null" class="go" @click="next">Continuer</button>
 </section>
 <section v-else>
  <h3>Mission accomplie</h3><p class="box">{{s.scores[mod.id]}} bonne(s) réponse(s) sur {{mod.quiz.length}}.</p>
  <button class="go" @click="home">Choisir la mission suivante</button>
 </section>
</main>
</template>
<style>
:root{--ink:#12324a;--bg:#f5f8f9;--red:#c62828;--green:#13795b}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.5 'Atkinson Hyperlegible',sans-serif}
header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 16px;background:var(--ink);color:#fff}
header a{background:var(--red);color:#fff;padding:8px 12px;border-radius:99px;text-decoration:none;white-space:nowrap}
main{max-width:640px;margin:auto;padding:16px}h1{font-size:2.1rem;line-height:1.15}ol{list-style:none;padding:0}
progress{width:100%;height:10px;accent-color:var(--green)}
button{font:inherit;color:inherit;cursor:pointer;min-height:48px}button:focus-visible,a:focus-visible{outline:3px solid #f4a100;outline-offset:2px}
.row{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#fff;border:1px solid #cbd8df;border-radius:10px;padding:12px;margin-bottom:8px}
.row small{margin-left:auto;color:var(--green)}.opt:disabled{cursor:default;color:var(--ink)}
.ok{border:3px solid var(--green);background:#e3f4ed}.ok::after{content:'✓';margin-left:auto}.ko{border:3px solid var(--red);background:#fdeaea}.ko::after{content:'✗';margin-left:auto}
.box{background:#fff;border-left:5px solid var(--green);padding:12px}
.go,.beat{width:100%;margin-top:12px;border-radius:10px;border:2px solid var(--ink);background:var(--ink);color:#fff}
.beat{background:#fff;color:var(--red);border-color:var(--red)}.on{animation:b .545s infinite}@keyframes b{50%{background:#fdd}}
.link{background:none;border:0;text-decoration:underline;padding:0}
@media(prefers-reduced-motion:reduce){.on{animation:none}}
</style>
