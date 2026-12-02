import fs from'node:fs';
const DV={e:'#DIV/0!'},VL={e:'#VALUE!'},RF={e:'#REF!'},NM={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const isE=v=>v&&typeof v==='object'&&v.e,fin=x=>Number.isFinite(x)?x:NU;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v,bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const s=x[3].replaceAll('$',''),a=s.split(':'),p=[a[0].charCodeAt(0)-64,+a[0].slice(1)],q=a[1]?[a[1].charCodeAt(0)-64,+a[1].slice(1)]:p;return['g',p[0],p[1],q[0],q[1]]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}
const e=cm();i++;return e};
const un=()=>op('-')||op('+')?['n',t[i++][5],un()]:pr();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cm=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm()}
function wb(t){const C=new Map(),od=[];
for(const ln of t.split('\n')){if(!ln)continue;const[rf,s]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r};
if(s[0]==='='){x.a=P(s.slice(1));od.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,x)}
const vl=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.v!==undefined)return x.v;if(x.b)return CI;x.b=1;const v=ev(x.a);x.b=0;x.v=v===null?0:v;return x.v};
const NT=/^\s*([+-]?\d+(?:\.\d+)?)\s*(%?)\s*$/;
const tN=v=>typeof v==='number'?v:v===null?0:isE(v)?v:typeof v==='boolean'?(v?1:0):((m=>m?(m[2]?+m[1]/100:+m[1]):VL)(NT.exec(v)));
const tT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const tB=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?v!==0:((u=>u==='TRUE'?true:u==='FALSE'?false:VL)(v.toUpperCase()));
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const od2=(a,b)=>{a=a??(typeof b==='number'?0:typeof b==='string'?'':false);b=b??(typeof a==='number'?0:typeof a==='string'?'':false);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n:null;
const cO2=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cO2(q)){if(isE(v))return v;if(typeof v==='number')o.push(v)}}else{const v=tN(ev(n));if(isE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=od2(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const Z=n=>{const v=tN(ev(n));return isE(v)?v:Math.trunc(v)};
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const sm2=x=>{let s=0;for(const y of x)s+=y;return s};
const pt=(a,k)=>{if(!cn(a,1,1))return VL;let n=tN(ev(a[0]));if(isE(n))return n;n=Math.trunc(n);if(n<61||n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sd=(a,l)=>{if(!cn(a,1,2))return VL;const t=tT(ev(a[0]));if(isE(t))return t;const n=a.length===2?Z(a[1]):1;if(isE(n))return n;if(n<0)return VL;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const ex=(a,h)=>{const x=nm(a);if(isE(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const FN={
SUM:a=>{const x=nm(a);return isE(x)?x:fin(sm2(x))},
AVERAGE:a=>{const x=nm(a);return isE(x)?x:x.length?fin(sm2(x)/x.length):DV},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cO2(q))if(typeof v==='number')n++}else{const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||typeof v==='string'&&!isE(tN(v)))n++}}return n},
IF:a=>{if(!cn(a,2,3))return VL;const c=tB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return VL;const v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VL;const c=Z(a[2]);if(isE(c))return c;const p=a.length===4?tB(ev(a[3])):true;if(isE(p))return p;if(c<1)return VL;if(c>q[3]-q[1]+1)return RF;const k=lk(v,cO2(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?NA:vl(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cn(a,2,3))return VL;const q=rc(a[0]);if(!q)return VL;let r=Z(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=Z(a[2]);if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VL;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return vl(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return VL;const v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VL;let t=1;if(a.length===3){t=Z(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return NA;const k=lk(v,cO2(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cO2(q):[ev(x)]){const t=tT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return VL;const t=tT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return VL;const p=[];for(const x of a){const v=Z(x);if(isE(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return NU;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:NU},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[1]===n[3]&&n[2]===n[4]?vl(n[1],n[2]):VL;if(k==='m')return NM;
if(k==='n'){if(n[1]==='+')return ev(n[2]);const x=tN(ev(n[2]));return isE(x)?x:x===0?0:-x}
if(k==='p'){const x=tN(ev(n[1]));return isE(x)?x:x/100}
if(k==='f')return Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):NM;
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&'){const s=tT(a);if(isE(s))return s;const t=tT(b);return isE(t)?t:s+t}
if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(isE(a))return a;if(isE(b))return b;const x=od2(a,b);return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}
const x=tN(a);if(isE(x))return x;const y=tN(b);if(isE(y))return y;
if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);if(o==='/')return y===0?DV:fin(x/y);
if(x===0&&y===0)return NU;if(x===0&&y<0)return DV;const p=Math.pow(x,y);return Number.isNaN(p)?NU:fin(p)}
return od.map(x=>{const v=vl(x.c,x.r);return`${String.fromCharCode(64+x.c)}${x.r}\t${isE(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v===null?'0':String(v)}\n`}).join('')}
for(const id of fs.readdirSync('/input').sort()){fs.mkdirSync('/output/'+id,{recursive:true});fs.writeFileSync('/output/'+id+'/values.txt',wb(fs.readFileSync('/input/'+id+'/workbook.txt','utf8')))}
