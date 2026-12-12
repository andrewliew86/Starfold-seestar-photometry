// Run with node test.cjs. Stub the browser surface for numerical regression tests.
const html=require('fs').readFileSync(__dirname+'/index.html','utf8')
const elements={},ctx=new Proxy({createRadialGradient(){return {addColorStop(){}}}},{get:(a,k)=>a[k]||(()=>{})})
function element(id){return elements[id]??={value:html.match(new RegExp('id="'+id+'"[^>]*value="([^"]+)"'))?.[1]||'3',clientWidth:650,clientHeight:320,close(){},classList:{toggle(){}},replaceChildren(x){this.value=x.value},getContext(){return ctx}}}
const document={getElementById:element,querySelectorAll:()=>[1,2,3].map(element)},window={},devicePixelRatio=1,matchMedia=()=>({matches:false}),requestAnimationFrame=()=>{},Option=function(x){this.value=x}
const assert=require('node:assert')
eval([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n')+`
console.log($('stats').innerHTML)
assert(Math.abs(1440/best.f-79.2)<1)
let input=[]
for(let j=0;j<2;j++){
let lines=['Name,EXP start,EXP start(JD),EXP end(JD),Mag(obs),Mag(err),SNR']
for(let i=0;i<240;i++){
let x=j+i/1440
lines.push(['Test','2026-01-0'+(j+1),2450000+x,2450000+x+.0001,8+j+.3*Math.sin(x*1440*tau/65),.04,i?45:5].join(','))}
input.push(...parse(lines.join('\\n')))}
init(input,false,2)
console.log(rows.length,1440/best.f,best.p)
assert.equal(rows.length,478)
assert(Math.abs(1440/best.f-65)<.05)
assert(Math.abs(rows[0].corrected-rows[239].corrected)<.6)
tab=1;render();tab=2;render();animate(100)
init(input.slice(0,1),false,1);assert.equal(best,null)
`)
