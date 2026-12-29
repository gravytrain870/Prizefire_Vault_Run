const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../app/src/main/assets/index.html'),'utf8');
const ops=[];const gradient={addColorStop(){}};
const ctx=new Proxy({}, {get(t,k){if(k==='createLinearGradient')return ()=>gradient;if(k in t)return t[k];return (...a)=>{if(k==='fillText')ops.push(a[0]);};},set(t,k,v){t[k]=v;return true;}});
class Element {
 constructor(id){this.id=id;this.hidden=false;this.children=[];this.textContent='';this.style={};this.events={};this.classList={toggle:(_c,v)=>this.hidden=!!v};}
 getContext(){return ctx;} getBoundingClientRect(){return {left:0,top:0,width:960,height:540};}
 append(...x){this.children.push(...x);} replaceChildren(){this.children=[];}
 addEventListener(t,f){this.events[t]=f;}setPointerCapture(){}
}
const elems=new Map();const get=id=>{if(!elems.has(id))elems.set(id,new Element(id));return elems.get(id);};
const store=new Map();let frame,time=0;
const env={console,performance:{now:()=>time},matchMedia:()=>({matches:true}),navigator:{maxTouchPoints:2,getGamepads:()=>[]},
 document:{getElementById:get,createElement:tag=>new Element(tag),addEventListener(){}},
 localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},
 requestAnimationFrame:f=>{frame=f;},addEventListener(){}};
env.window=env;
vm.createContext(env);for(const s of html.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g))vm.runInContext(s[1],env);
const run=s=>vm.runInContext(s,env);const advance=n=>{for(let i=0;i<n;i++){time+=1000/60;frame(time);}};
advance(1);assert(!get('menu').hidden);assert(ops.includes('SCORE'));get('help').onclick();assert(!get('instructions').hidden);get('back').onclick();get('start').onclick();
assert(get('menu').hidden);assert(!get('dash').hidden);
const canvas=get('canvas');const emit=(t,id,x,y)=>canvas.events[t]({pointerType:'touch',pointerId:id,clientX:x,clientY:y,preventDefault(){}});
emit('pointerdown',1,200,300);emit('pointerdown',2,700,300);emit('pointermove',1,242,300);emit('pointermove',2,745,300);advance(20);
assert(run('g.player.x')>530);assert(run('g.bullets.some(b=>b.team==="player")'));
emit('pointerup',1,242,300);emit('pointerup',2,745,300);get('dash').onclick();advance(1);assert(run('g.player.dashCd')>0);
get('pause').onclick();assert(!get('paused').hidden);const tick=run('g.tick');advance(10);assert.equal(run('g.tick'),tick);get('resume').onclick();
run('g.queue=0; g.enemies=[]; g.portals=[]; g.bossPending=false');advance(2);assert(!get('upgrade').hidden);assert.equal(get('cards').children.length,3);get('cards').children[0].onclick();assert.equal(run('g.wave'),2);
get('pause').onclick();get('quit').onclick();assert(!get('gameover').hidden);assert.equal(store.get('pf.wave'),'2');
console.log('PASS: UI script execution, render calls, menus, two simultaneous pointer controls, dash, pause, perk selection, record save (mocked browser)');
