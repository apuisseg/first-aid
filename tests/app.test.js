import {describe,it,expect,beforeEach,vi} from 'vitest'
import {mount} from '@vue/test-utils'
import App from '../src/App.vue'
import modules from '../src/data.js'
import {useGame,KEY} from '../src/game.js'
beforeEach(()=>sessionStorage.clear())
describe('jeu',()=>{
 it('a des questions valides',()=>modules.forEach(m=>m.quiz.forEach(q=>expect(q[1][q[2]]).toBeTruthy())))
 it('termine une mission et compte le score',()=>{
  const g=useGame();g.open('pls');g.next();g.next();g.next();expect(g.s.step).toBe(2)
  g.pick(0);g.pick(1);g.next();expect(g.s.scores.pls).toBe(1)
 })
 it('reprend la sauvegarde puis réinitialise',()=>{
  const a=useGame();a.open('rcp');a.next()
  const b=useGame();expect(b.s.step).toBe(1);b.reset();expect(b.s.mod).toBe(null)
 })
 it('ignore une sauvegarde corrompue',()=>{sessionStorage.setItem(KEY,'{');expect(useGame().s.mod).toBe(null)})
 it('se joue dans l’interface avec le métronome',async()=>{
  vi.useFakeTimers()
  const w=mount(App);await w.findAll('.row')[4].trigger('click');await w.find('.go').trigger('click')
  await w.find('.beat').trigger('click');expect(w.text()).toContain('Arrêter');vi.advanceTimersByTime(1000)
  for(let i=0;i<3;i++)await w.find('.go').trigger('click')
  await w.findAll('.opt')[0].trigger('click');expect(w.text()).toContain('Pas tout à fait')
  w.unmount();vi.useRealTimers()
 })
})
