import fs from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const E=c=>({e:c}),e=v=>v?.e
const[_v,_d,_r,_n,_a,_m,_c]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E)
const F=x=>isFinite(x)?x:_m
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;const m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[4]=='%'?+m[1]/100:+m[1]:_v}
const S=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:_v)(v.toUpperCase())
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2
const bl=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v
const J=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const W=v=>e(v)?v:Math.trunc(v)
const E0=-2209161600000,DY=864e5
const D=(y,m,d)=>(Date.UTC(y,m-1,d)-E0)/DY
const C=n=>new Date(E0+n*DY).toJSON().slice(0,10).split('-').map(x=>+x)
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function X(s){const t=[],R=[];let m;T.lastIndex=0;while(m=T.exec(s))t.push(m);let i=0;const o=v=>t[i]&&t[i][5]===v,b=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x},p=()=>{const q=t[i++];if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1).replaceAll('""','"')];if(q[3]){const z=q[3].replaceAll('$','').split(':').map(at),a=z[0],c=z[1]||z[0];return R[R.push(['g',a[0],a[1],c[0],c[1]])-1]}if(q[4]){const w=q[4].toUpperCase();if(o('(')){i++;const A=[];for(;!o(')');o(',')&&i++)A.push(g());i++;return['f',w,A]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w]}const v=g();i++;return v},u=()=>{let x=o('-')||o('+')?['u',t[i++][5],u()]:p();for(;o('%');i++)x=['p',x];return x},g=b(b(b(b(b(u,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return[g(),R]}
function Y(s){const M=new Map(),Q=[];for(const L of s.split('\n')){if(!L)continue;const[r,x]=L.split('\t'),[c,w]=at(r),o={c,r:w};if(x[0]=='='){o.a=X(x.slice(1));Q.push(r)}else o.v=x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;M.set(w*32+c,o)}
const A=[...M.values()].filter(o=>o.a),d=new Map()
for(const q of A){const s2=new Set();for(const z of q.a[1])for(const o of A)if(o.c>=z[1]&&o.c<=z[3]&&o.r>=z[2]&&o.r<=z[4])s2.add(o);d.set(q,s2)}
const Z=new Set()
for(const q of A){const s2=new Set([q]),st=[...d.get(q)];while(st.length){const v=st.pop();if(v===q){Z.add(q);break}if(!s2.has(v)){s2.add(v);st.push(...d.get(v))}}}
const G=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Z.has(x))return _c;if(x.v===undefined){x.v=ev(x.a[0]);if(x.v===null)x.v=0}return x.v}
const U=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o}
const L=(v,l,t)=>{let ff=-1;for(const[q,x]of l.entries()){if(x===null||e(x)||k(x)!==k(v))continue;const o=J(x,v);if(t===0){if(o===0)return q}else if(t===1?o<=0:o>=0)ff=q;else break}return ff}
const sd=(a,l)=>{const t=S(ev(a[0]));if(e(t))return t;const n=a.length==2?W(N(ev(a[1]))):1;if(e(n))return n;return l?t.slice(0,n):n===0?'':t.slice(-n)}
const pt=(a,q)=>{let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);return n<61||n>2958465?_m:C(n)[q]}
const g2=(a,fn)=>{const o=[];for(const x of a){if(x[0]=='g'){for(const v of U(x)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(x));if(e(v))return v;o.push(v)}}return fn(o)}
const F2={
SUM:a=>g2(a,x=>F(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>g2(a,x=>x.length?F(x.reduce((s,y)=>s+y,0)/x.length):_d),
MIN:a=>g2(a,x=>x.length?Math.min(...x):0),
MAX:a=>g2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){if(x[0]=='g'){for(const v of U(x))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!e(N(v)))n++}return n},
IF:a=>{const c=B(ev(a[0]));if(e(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return _a;const q=a[1],col=W(N(ev(a[2])));if(e(col))return col;const ap=a.length==4?B(ev(a[3])):true;if(e(ap))return ap;if(col<1)return _v;if(col>q[3]-q[1]+1)return _r;const kk=L(v,U(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(kk<0)return _a;return G(q[1]+col-1,q[2]+kk)},
INDEX:a=>{const q=a[0];let row=W(N(ev(a[1])));if(e(row))return row;let col=a.length==3?W(N(ev(a[2]))):1;if(e(col))return col;if(a.length<3&&q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return _v;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return _r;return G(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return _a;const q=a[1];let t=1;if(a.length==3){t=W(N(ev(a[2])));if(e(t))return t;t=Math.sign(t)}const kk=L(v,U(q),t);return kk<0?_a:kk+1},
CONCAT:a=>{let s='';for(const x of a)for(const v of x[0]=='g'?U(x):[ev(x)]){const t=S(v);if(e(t))return t;s+=t}return s},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{const t=S(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{const p=a.map(x=>W(N(ev(x))));for(const n of p)if(e(n))return n;if(p[0]<1900||p[0]>9999)return _m;const s=D(p[0],p[1],p[2]);return s<61||s>2958465?_m:s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)}
function bi(op,a,b){if(op=='&'){const s=S(a),t=e(s)?s:S(b);return e(t)?t:s+t}if('=<>'.includes(op[0])){if(e(a))return a;if(e(b))return b;const o=J(a,b);return[o==0,o!=0,o<0,o>0,o<=0,o>=0]['=,<>,<,>,<=,>='.split(',').indexOf(op)]}const x=N(a),y=e(x)?x:N(b);if(e(y))return y;const z={'+':x+y,'-':x-y,'*':x*y,'/':y===0?_d:x/y,'^':x===0&&y===0?_m:x===0&&y<0?_d:Number.isNaN(Math.pow(x,y))?_m:Math.pow(x,y)}[op];return e(z)?z:F(z)}
function ev(n){const q=n[0];if(q=='l')return n[1];if(q=='g')return n[1]==n[3]&&n[2]==n[4]?G(n[1],n[2]):_v;if(q=='n')return _n;if(q=='u'){const v=ev(n[2]),x=N(v);return n[1]=='+'?v:e(x)?x:x===0?0:-x}if(q=='p'){const x=N(ev(n[1]));return e(x)?x:x/100}if(q=='f')return(F2[n[1]]||(()=>_n))(n[2]);return bi(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v
return Q.map(r=>r+'\t'+fm(G(...at(r)))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const p='/'+id;fs.mkdirSync(O+p,{recursive:true});fs.writeFileSync(O+p+'/values.txt',Y(fs.readFileSync(I+p+'/workbook.txt','utf8')))}
