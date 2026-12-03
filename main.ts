import{readFileSync as f,readdirSync as d,mkdirSync as m,writeFileSync as w}from"node:fs";
const EP=Date.UTC(1899,11,30),NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let[V,W,X,Y,Z,U,K]=["#VALUE!","#DIV/0!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"].map(e=>({e}));
let C,NS;
const fi=x=>isFinite(x)?x:U,rk=v=>typeof v=="number"?0:typeof v=="string"?1:2,ck=(A,a,b)=>{if(A.length<a|A.length>b)throw V},hn=a=>Math.trunc(tn(ev(a))),z=v=>rk(v)==2?false:rk(v)?"":0;
function tn(v){if(typeof v=="number")return v;if(v==null)return 0;if(typeof v=="boolean")return+v;let m=NR.exec(v);if(!m)throw V;return+m[1]/(m[2]?100:1)}
function tt(v){if(typeof v=="string")return v;if(v==null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";return v==0?"0":""+ +v.toPrecision(15)}
function tb(v){if(typeof v=="boolean")return v;if(v==null)return false;if(typeof v=="number")return v!=0;let u=v.toUpperCase();return{TRUE:true,FALSE:false}[u]??(()=>{throw V})()}
function cp(a,b){a??=z(b);b??=z(a);let r=rk(a)-rk(b);if(r)return r<0?-1:1;if(typeof a=="string"){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const TR=/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),]/g;
function ps(z){NS=[];let t=z.match(TR),j=0;let o=v=>t[j]==v;let xp=()=>{if(t[j++]!=")")throw 0};let bi=(n,ops)=>()=>{let a=n(),p;for(;p=t[j],ops.includes(p);){j++;a=[5,p,a,n()]}return a};
let pr=()=>{let u=t[j++];if(u[0]=='"')return[0,u.slice(1,-1).replaceAll('""','"')];if(u[0]>="0"&&u[0]<="9")return[0,+u];if(u=="("){let e=cm();xp();return e}let v=u.replaceAll("$",""),w=v.toUpperCase();if(t[j]=="("){j++;let A=[];if(t[j]!=")"){A.push(cm());for(;t[j]==",";){j++;A.push(cm())}}xp();return[6,w,A]}if(/^[A-Z][1-9]\d{0,2}(:[A-Z][1-9]\d{0,2})?$/.test(v)){let a=v.split(":").map(x=>[x.charCodeAt(0)-64,+x.slice(1)]);a[1]=a[1]||a[0];let y=[2,Math.min(a[0][0],a[1][0]),Math.min(a[0][1],a[1][1]),Math.max(a[0][0],a[1][0]),Math.max(a[0][1],a[1][1])];NS.push(y);return y}return w=="TRUE"?[0,true]:w=="FALSE"?[0,false]:[3,w]};
let un=()=>o("-")||o("+")?[4,t[j++],un()]:pr();let pc=()=>{let a=un();for(;o("%");j++)a=[4,"%",a];return a};let pw=bi(pc,"^"),pd=bi(pw,"*/"),sm=bi(pd,"+-"),cc=bi(sm,"&"),cm=bi(cc,"=<> < > <= >=");return cm()}
function cv(c,r){let x=C[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.y)throw K;if(x.v===undefined)x.v=ev(x.a)??0;return x.v}
function ev(n){let k=n[0];if(k==0)return n[1];if(k==2)return n[1]==n[3]&&n[2]==n[4]?cv(n[1],n[2]):V;if(k==3)throw Y;if(k==4){let v=ev(n[2]);if(n[1]=="+")return v;let x=tn(v);return n[1]=="%"?x/100:-x||0}if(k==6)return fn(n[1],n[2]);return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(o,a,b){if(o=="&")return tt(a)+tt(b);if("=<>".includes(o[0])){let c=cp(a,b);return eval("c"+(o=="="?"==":o=="<>"?"!=":o)+"0")}let x=tn(a),y=tn(b);if(o=="/"){if(y==0)throw W;return fi(x/y)}if(o!="^")return fi(eval("x"+o+"y"));if(x==0){if(y==0)throw U;if(y<0)throw W}let p=Math.pow(x,y);if(p!=p)throw U;return fi(p)}
function rc(n){return n[0]==2?n:null}
function cls(q){let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o}
function lk(v,q,t){let g=-1,w=q[3]-q[1]+1,n=(q[4]-q[2]+1)*w;for(let k=0;k<n;k++){let x;try{x=cv(q[1]+k%w,q[2]+(k/w|0))}catch(e){continue}if(x==null||rk(x)!=rk(v))continue;let o=cp(x,v);if(t==0){if(o==0)return k}else if(o*t<=0)g=k;else break}return g}
function nums(A){let o=[];for(let a of A){let q=rc(a);if(q)o.push(...cls(q).filter(v=>v===+v));else o.push(tn(ev(a)))}return o}
function sd(A,l){ck(A,1,2);let t=tt(ev(A[0]));let n=A.length==2?hn(A[1]):1;if(n<0)throw V;return l?t.slice(0,n):n==0?"":t.slice(-n)}
function pt(A,k){ck(A,1,1);let n=hn(A[0]);if(n<61|n>2958465)throw U;let g=new Date(EP+n*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]}
function lu(A){let v=ev(A[0]);if(v==null)throw Z;let q=rc(A[1]);if(!q)throw V;return[v,q]}
function fn(F,A){
if(F=="SUM"||F=="AVERAGE"||F=="MIN"||F=="MAX"){let x=nums(A),s=x.reduce((a,b)=>a+b,0);if(F=="SUM")return fi(s);if(F=="AVERAGE"){if(!x.length)throw W;return fi(s/x.length)}let m=x.length?x[0]:0;for(let v of x)if(F=="MIN"?v<m:v>m)m=v;return m}
if(F=="COUNT"){let k=0;for(let a of A){let q=rc(a);if(q){for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){try{let v=cv(c,r);if(v===+v)k++}catch(e){}}}else{try{let v=ev(a);if(typeof v!="string")k+=v===+v||typeof v=="boolean";else{tn(v);k++}}catch(e){}}}return k}
if(F=="IF"){ck(A,2,3);let c=tb(ev(A[0]));if(c)return ev(A[1]);return A.length==3?ev(A[2]):false}
if(F=="VLOOKUP"){ck(A,3,4);let[v,q]=lu(A);let col=hn(A[2]);let ap=A.length==4?tb(ev(A[3])):true;if(col<1)throw V;if(col>q[3]-q[1]+1)throw X;let k=lk(v,(q[3]=q[1],q),ap?1:0);if(k<0)throw Z;return cv(q[1]+col-1,q[2]+k)}
if(F=="INDEX"){ck(A,2,3);let q=rc(A[0]);if(!q)throw V;let row=hn(A[1]);let col=1;if(A.length==3)col=hn(A[2]);else if(q[2]==q[4]&q[3]>q[1]){col=row;row=1}if(row<1|col<1)throw V;if(row>q[4]-q[2]+1|col>q[3]-q[1]+1)throw X;return cv(q[1]+col-1,q[2]+row-1)}
if(F=="MATCH"){ck(A,2,3);let[v,q]=lu(A);let t=1;if(A.length==3)t=Math.sign(hn(A[2]));if(q[2]!=q[4]&q[1]!=q[3])throw Z;let k=lk(v,q,t);if(k<0)throw Z;return k+1}
if(F=="CONCAT"){let s="";for(let a of A){let q=rc(a);for(let v of q?cls(q):[ev(a)])s+=tt(v)}return s}
if(F=="LEFT"||F=="RIGHT")return sd(A,F=="LEFT");
if(F=="LEN"){ck(A,1,1);return tt(ev(A[0])).length}
if(F=="DATE"){ck(A,3,3);let p=A.map(hn);if(p[0]<1900|p[0]>9999)throw U;let r=Math.round((Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5);if(!isFinite(r))throw U;if(r<=60)r--;if(r<61|r>2958465)throw U;return r}
let k={YEAR:0,MONTH:1,DAY:2}[F];if(k!=null)return pt(A,k);
throw Y}
function cy(f){let h=new Set(f.d),s=[...h];for(;s.length;){let x=s.pop();if(x==f)return true;for(let y of x.d)h.has(y)||(h.add(y),s.push(y))}return false}
function cn(t){if(t[0]=="'")return t.slice(1);if(t=="TRUE"||t=="FALSE")return t=="TRUE";if(/^-?\d+(\.\d+)?$/.test(t))return+t;return t}
function fv(v){if(typeof v=="boolean")return v?"TRUE":"FALSE";if(typeof v=="string")return JSON.stringify(v);return String(v||0)}
let e=process.env,I=e.MAKEFUN_INPUT_DIR||"/input",O=e.MAKEFUN_OUTPUT_DIR||"/output";
for(let id of d(I).sort()){let tx=f(I+"/"+id+"/workbook.txt","utf8");C={};let fs=[];
for(let ln of tx.split("\n").filter(Boolean)){let[rf,ct]=ln.split("\t"),c=rf.charCodeAt(0)-64,r=+rf.slice(1),fm=ct[0]=="=",x={f:fm,c,r,rf};if(fm){x.a=ps(ct.slice(1));x.n=NS;fs.push(x)}else x.v=cn(ct);C[r*32+c]=x}
for(let x of fs){let s=new Set();let ad=(c,r)=>{let g=C[r*32+c];g&&g.f&&s.add(g)};for(let n of x.n)for(let r=n[2];r<=n[4];r++)for(let cc=n[1];cc<=n[3];cc++)ad(cc,r);x.d=s}
for(let x of fs)x.y=cy(x);
let o="";for(let x of fs){try{o+=x.rf+"\t"+fv(cv(x.c,x.r))+"\n"}catch(e){o+=x.rf+"\t"+e.e+"\n"}}
m(O+"/"+id,{recursive:!0});w(O+"/"+id+"/values.txt",o)}
