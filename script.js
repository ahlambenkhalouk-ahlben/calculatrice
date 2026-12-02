const $=s=>document.querySelector(s);
let expr='',ans=0,fresh=false,deg=true,second=false,msg='',resText='',hist=[];
const D=n=>({t:n,v:n,c:'num'});
const rows=[
 {t:'2nd',c:'fn mod',id:'second'},{t:'DEG',c:'fn mod',id:'mode'},{t:'abs',v:'abs(',c:'fn'},{t:'⌫',c:'fn',id:'back'},{t:'AC',c:'clr',id:'clear'},
 {t:'sin',t2:'sin⁻¹',v:'sin(',v2:'asin(',c:'fn'},{t:'cos',t2:'cos⁻¹',v:'cos(',v2:'acos(',c:'fn'},{t:'tan',t2:'tan⁻¹',v:'tan(',v2:'atan(',c:'fn'},{t:'ln',t2:'eˣ',v:'ln(',v2:'e^(',c:'fn'},{t:'log',t2:'10ˣ',v:'log(',v2:'10^(',c:'fn'},
 {t:'x²',t2:'x³',v:'^2',v2:'^3',o:1,c:'fn'},{t:'xʸ',v:'^',o:1,c:'fn'},{t:'√',t2:'∛',v:'√(',v2:'cbrt(',c:'fn'},{t:'1/x',v:'^(−1)',o:1,c:'fn'},{t:'n!',v:'!',o:1,c:'fn'},
 {t:'π',v:'π',c:'fn'},{t:'e',v:'e',c:'fn'},{t:'(',v:'(',c:'fn'},{t:')',v:')',o:1,c:'fn'},{t:'%',v:'%',o:1,c:'fn'},
 D('7'),D('8'),D('9'),{t:'×',v:'×',o:1,c:'op'},{t:'÷',v:'÷',o:1,c:'op'},
 D('4'),D('5'),D('6'),{t:'+',v:'+',o:1,c:'op'},{t:'−',v:'−',o:1,c:'op'},
 D('1'),D('2'),D('3'),{t:'±',c:'fn',id:'sign'},{t:'=',c:'eq',id:'eq'},
 {t:'0',v:'0',c:'num w2'},D('.'),{t:'Ans',v:'Ans',c:'fn'}
];
const btns=[];
rows.forEach(k=>{const b=document.createElement('button');b.className=k.c;b.textContent=k.t;b.onclick=()=>press(k);$('#pad').append(b);btns.push([b,k])});

const rad=x=>deg?x*Math.PI/180:x, back_=x=>deg?x*180/Math.PI:x;
function fact(n){if(n<0||n>170||Math.abs(n-Math.round(n))>1e-9)return NaN;let r=1;for(let i=2;i<=Math.round(n);i++)r*=i;return r}
function fn(f,v){switch(f){
 case'sin':return Math.sin(rad(v));case'cos':return Math.cos(rad(v));
 case'tan':return deg&&Math.abs((((v%180)+180)%180)-90)<1e-9?NaN:Math.tan(rad(v));
 case'asin':return back_(Math.asin(v));case'acos':return back_(Math.acos(v));case'atan':return back_(Math.atan(v));
 case'ln':return Math.log(v);case'log':return Math.log10(v);case'sqrt':return Math.sqrt(v);case'cbrt':return Math.cbrt(v);case'abs':return Math.abs(v)}}
function tokenize(s){const t=[];let i=0,m;
 while(i<s.length){const c=s[i],rest=s.slice(i);
  if(m=rest.match(/^(\d+\.?\d*|\.\d+)/)){t.push({n:parseFloat(m[0])});i+=m[0].length}
  else if(m=rest.match(/^(asin|acos|atan|sin|cos|tan|ln|log|abs|cbrt)/)){t.push({f:m[0]});i+=m[0].length}
  else if(rest.startsWith('Ans')){t.push({n:ans});i+=3}
  else if(c==='√'){t.push({f:'sqrt'});i++}
  else if(c==='π'){t.push({n:Math.PI});i++}
  else if(c==='e'){t.push({n:Math.E});i++}
  else if('+−×÷^!%()'.includes(c)){t.push({o:c});i++}
  else throw 0}
 return t}
function evaluate(s){
 s+=')'.repeat(Math.max(0,(s.match(/\(/g)||[]).length-(s.match(/\)/g)||[]).length));
 const t=tokenize(s);let p=0;const isO=o=>t[p]&&t[p].o===o;
 const expr=()=>{let v=term();while(isO('+')||isO('−')){const o=t[p++].o,r=term();v=o==='+'?v+r:v-r}return v};
 const term=()=>{let v=unary();for(;;){
   if(isO('×')||isO('÷')){const o=t[p++].o,r=unary();v=o==='×'?v*r:v/r}
   else if(t[p]&&(t[p].n!==undefined||t[p].f||isO('(')))v*=unary();
   else return v}};
 const unary=()=>{if(isO('−')){p++;return -unary()}if(isO('+')){p++;return unary()}return pow()};
 const pow=()=>{const b=post();if(isO('^')){p++;return Math.pow(b,unary())}return b};
 const post=()=>{let v=prim();while(isO('!')||isO('%'))v=t[p++].o==='!'?fact(v):v/100;return v};
 const prim=()=>{const k=t[p++];if(!k)throw 0;
  if(k.n!==undefined)return k.n;
  if(k.o==='('){const v=expr();if(!isO(')'))throw 0;p++;return v}
  if(k.f){if(!isO('('))throw 0;p++;const v=expr();if(!isO(')'))throw 0;p++;return fn(k.f,v)}
  throw 0};
 const v=expr();if(p<t.length)throw 0;return v}
function fmt(v){if(!isFinite(v))return null;v=Math.abs(v)<1e-14?0:parseFloat(v.toPrecision(12));const a=Math.abs(v);
 return a!==0&&(a>=1e12||a<1e-6)?v.toExponential().replace('e+','e'):String(v)}

function put(s,o){if(fresh){expr=o?'Ans':'';fresh=false}msg='';if(expr.length<80)expr+=s;render()}
function press(k){
 if(k.id==='second'){second=!second;labels()}
 else if(k.id==='mode'){deg=!deg;labels()}
 else if(k.id==='back')back();
 else if(k.id==='clear')clear();
 else if(k.id==='sign')sign();
 else if(k.id==='eq')eq();
 else put(second&&k.v2?k.v2:k.v,k.o);
 render()}
function back(){fresh=false;msg='';expr=expr.replace(/(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|ln\(|log\(|abs\(|cbrt\(|Ans|.)$/,'');render()}
function clear(){hist=[];tape();expr='';fresh=false;msg='';resText='';render()}
function sign(){msg='';if(fresh){expr='−Ans';fresh=false}
 else if(/\(−[\d.]+\)$/.test(expr))expr=expr.replace(/\(−([\d.]+)\)$/,'$1');
 else if(/[\d.]+$/.test(expr))expr=expr.replace(/([\d.]+)$/,'(−$1)');
 else expr+='−'}
function eq(){if(!expr||fresh)return;
 try{const v=evaluate(expr),f=fmt(v);if(f===null){msg='Undefined';return}
  hist.push({e:expr,r:f});if(hist.length>30)hist.shift();ans=v;resText=f;fresh=true;tape()}
 catch(e){msg='Incomplete expression'}}
function labels(){btns.forEach(([b,k])=>{if(k.id==='mode')b.textContent=deg?'DEG':'RAD';else b.textContent=second&&k.t2?k.t2:k.t});
 btns[0][0].classList.toggle('on',second)}
function tape(){const t=$('#tape');t.innerHTML='';
 hist.forEach(h=>{const b=document.createElement('button');b.className='tp';b.textContent=h.e+' = '+h.r;b.onclick=()=>{expr=h.e;fresh=false;msg='';render()};t.append(b)});
 t.scrollTop=t.scrollHeight}
function render(){
 $('#ex').textContent=expr||'0';
 let r='',live=false;
 if(msg)r=msg;else if(fresh)r=resText;
 else if(expr&&!/^[\d.]+$/.test(expr)){try{const f=fmt(evaluate(expr));if(f!==null){r=f;live=true}}catch(e){}}
 const el=$('#re');el.textContent=r||'\u00a0';el.classList.toggle('live',live);
 el.style.fontSize=r.length>14?'22px':r.length>10?'28px':'38px';
 $('#fd').textContent=deg?'DEG':'RAD';$('#f2').hidden=!second}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;
 if(/^[0-9.]$/.test(k))put(k);else if(k==='+')put('+',1);else if(k==='-')put('−',1);else if(k==='*')put('×',1);
 else if(k==='/'){e.preventDefault();put('÷',1)}else if(k==='^')put('^',1);else if(k==='(')put('(');else if(k===')')put(')',1);
 else if(k==='!')put('!',1);else if(k==='%')put('%',1);else if(k==='p')put('π');
 else if(k==='Enter'||k==='='){e.preventDefault();eq();render()}
 else if(k==='Backspace')back();else if(k==='Escape')clear()})
render();