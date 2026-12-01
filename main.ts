import fs from"node:fs";
const IN=process.env.MAKEFUN_INPUT_DIR||"/input",OU=process.env.MAKEFUN_OUTPUT_DIR||"/output",EP=-2209161600000,K=(c,r)=>String.fromCharCode(65+c)+r,Q=c=>{throw{e:c}};
function N(v){if(typeof v!="string")return+v||0;let t=v.trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/.test(t))Q("#VALUE!");return+t.replace("%","")/100**t.endsWith("%")}
function S(v){return typeof v=="string"?v:v==null?"":typeof v=="boolean"?v?"TRUE":"FALSE":""+v.toPrecision(15)*1}
function B(v){if(typeof v!="string")return!!v;let t=v.toLowerCase();if(t=="true"||t=="false")return t=="true";Q("#VALUE!")}
function R(v){return typeof v=="number"?0:typeof v=="string"?1:2}
function W(a,b){let z=[0,"",false];if(a===null)a=z[R(b)];if(b===null)b=z[R(a)];let x=R(a)-R(b);if(x)return x;if(typeof a=="string")a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
function M(op,a,b){let c=W(a,b);return op=="="?c==0:op=="<>"?c!=0:op[1]=="="?op[0]=="<"?c<=0:c>=0:op=="<"?c<0:c>0}
function O(op,l,r){let a=l(),b=r(),z;if(op=="&")return S(a)+S(b);if("=<>".includes(op[0]))return M(op,a,b);a=N(a);b=N(b);if(op=="/"){if(!b)Q("#DIV/0!");z=a/b}else if(op=="^"){if(!a&&(!b||b<0))Q(!b?"#NUM!":"#DIV/0!");z=Math.pow(a,b)}else z=op=="+"?a+b:op=="-"?a-b:a*b;if(!isFinite(z))Q("#NUM!");return z}
let cs,mem,cyc,T,P,ED;
function C(k){let c=cs[k];if(!c||!c.f)return c?c.v:null;if(k in mem){let v=mem[k];if(v&&v.e)throw v;return v}if(k in cyc)throw mem[k]={e:"#CIRC!"};let v;try{v=c.a()}catch(e){v=e&&e.e?e:{e:"#VALUE!"}}if((mem[k]=v)&&v.e)throw v;return v}
function ks(g){let o=[];for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)o.push(K(c,r));return o}
function L(v,g,t){let r=R(v),last=-1,q=ks(g);for(let i=0;i<q.length;i++){let c;try{c=C(q[i])}catch(e){continue}if(c!=null&&R(c)==r){let d=W(c,v);if(!t){if(!d)return i}else if(d*t<=0)last=i;else break}}return last}
function I(a){return Math.trunc(N(a()))}
function sb(s){if(!(s>=61&&s<=2958465))Q("#NUM!");return s}
function F(args,f,g,w){for(let a of args){if(a.g)for(let k of ks(a.g)){try{f(C(k))}catch(e){if(w)continue;throw e}}else{let v;try{v=a()}catch(e){if(w)continue;throw e}g(v)}}}
function fn(u,args){
if(u=="SUM"||u=="AVERAGE"||u=="MIN"||u=="MAX"){let s=0,n=0,mn=0,mx=0;const ad=v=>{s+=v;n++;if(v<mn||n<2)mn=v;if(v>mx||n<2)mx=v};F(args,v=>{if(typeof v=="number")ad(v)},v=>ad(N(v)));if(u=="SUM"){if(!isFinite(s))Q("#NUM!");return s}if(u=="AVERAGE"){if(!n)Q("#DIV/0!");if(!isFinite(s))Q("#NUM!");return s/n}return u=="MIN"?n?mn:0:n?mx:0}
if(u=="COUNT"){let n=0;F(args,v=>{if(typeof v=="number")n++},v=>{if(typeof v=="string")try{N(v);n++}catch(e){}else if(v!=null)n++},1);return n}
if(u=="CONCAT"){let o="",h=v=>o+=S(v);F(args,h,h);return o}
if(u=="IF"){if(args.length<2||args.length>3)Q("#VALUE!");let b=B(args[0]());if(b)return args[1]();return args.length==3?args[2]():false}
if(u=="VLOOKUP"){if(args.length<3||args.length>4)Q("#VALUE!");let v=args[0]();if(v===null)Q("#N/A");let g=args[1].g;if(!g)Q("#VALUE!");let c=I(args[2]);let ap=args.length==4?B(args[3]()):true;if(c<1)Q("#VALUE!");if(c>g[2]-g[0]+1)Q("#REF!");let i=L(v,[g[0],g[1],g[0],g[3]],ap?1:0);if(i<0)Q("#N/A");return C(K(g[0]+c-1,g[1]+i))}
if(u=="INDEX"){if(args.length<2||args.length>3)Q("#VALUE!");let g=args[0].g;if(!g)Q("#VALUE!");let h=g[3]-g[1]+1,w=g[2]-g[0]+1,r,c;if(args.length==2){let v=I(args[1]);r=h==1&&w>1?1:v;c=r==1?v:1}else{r=I(args[1]);c=I(args[2])}if(r<1||c<1)Q("#VALUE!");if(r>h||c>w)Q("#REF!");return C(K(g[0]+c-1,g[1]+r-1))}
if(u=="MATCH"){if(args.length<2||args.length>3)Q("#VALUE!");let v=args[0]();if(v===null)Q("#N/A");let g=args[1].g;if(!g)Q("#VALUE!");let ty=1;if(args.length==3)ty=Math.sign(I(args[2]));if(g[3]>g[1]&&g[2]>g[0])Q("#N/A");let i=L(v,g,ty);if(i<0)Q("#N/A");return i+1}
if(u=="LEN"){if(args.length!=1)Q("#VALUE!");return S(args[0]()).length}
if(u=="LEFT"||u=="RIGHT"){if(args.length<1||args.length>2)Q("#VALUE!");let t=S(args[0]());let n=1;if(args.length==2)n=I(args[1]);if(n<0)Q("#VALUE!");if(u=="LEFT")return t.slice(0,n);return n>=t.length?t:t.slice(t.length-n)}
if(u=="DATE"){if(args.length!=3)Q("#VALUE!");let y=I(args[0]),m=I(args[1]),d=I(args[2]);if(y<1900||y>9999)Q("#NUM!");return sb((Date.UTC(y,m-1,d)-EP)/864e5)}
if(u=="YEAR"||u=="MONTH"||u=="DAY"){if(args.length!=1)Q("#VALUE!");let s=sb(Math.floor(N(args[0]())));let d=new Date(EP+s*864e5);if(u=="YEAR")return d.getUTCFullYear();if(u=="MONTH")return d.getUTCMonth()+1;return d.getUTCDate()}
Q("#NAME?")}
const RX=/\s*(\d+\.?\d*|"(([^"]|"")*)"|\$?[\w$]+\d*|<>|<=|>=|[-+*/^&=<>%(),:])/g;
function tk(s){let t=[];for(let m of s.matchAll(RX)){let x=m[1],c=x[0];
t.push(c>="0"&&c<="9"?["n",+x]:c=='"'?["s",m[2].replaceAll('""','"')]:"+-*/^%(),:<>=&".includes(c)?["o",x]:["w",x]);
}return t}
function rf(w){let m=w.match(/\$?([A-Z])\$?(\d+)/);return m?[m[1].charCodeAt(0)-65,+m[2]]:null}
function isOp(o){let t=T[P];return t&&t[0]=="o"&&t[1]==o}
function pe(d){let l=pu();while(1){let t=T[P];if(!t||t[0]!="o")break;let o=t[1];let p="^*/+-&".indexOf(o[0]);p=p<0?"=<>".includes(o[0])?1:0:5-(p+1>>1);if(!p||p<d)break;T[P++];let m=l,n=pe(p+1);l=()=>O(o,m,n)}return l}
function pu(){let t=T[P];if(t&&t[0]=="o"&&"+-".includes(t[1])){let o=T[P++][1],x=pu();return()=>o=="+"?x():-N(x())||0}let x=pr();while(isOp("%")){T[P++];let m=x;x=()=>N(m())/100}return x}
const V=()=>Q("#VALUE!");
function pr(){let t=T[P++];if(!t)return V;if("ns".includes(t[0]))return()=>t[1];if(t[0]=="o"&&t[1]=="("){let x=pe();if(isOp(")"))T[P++];return x}if(t[0]=="w"){let w=t[1],u=w.toUpperCase();if(u=="TRUE")return()=>true;if(u=="FALSE")return()=>false;if(isOp("(")){T[P++];let a=[];while(T[P]&&!isOp(")")){a.push(pe());if(isOp(","))T[P++]}if(isOp(")"))T[P++];return()=>fn(u,a)}let k=rf(u);if(k){ED.push(K(k[0],k[1]));if(isOp(":")){T[P++];let y=T[P++];let k2=y&&y[0]=="w"?rf(y[1].toUpperCase()):null;if(k2){let g=[Math.min(k[0],k2[0]),Math.min(k[1],k2[1]),Math.max(k[0],k2[0]),Math.max(k[1],k2[1])];ED.push(...ks(g));let f=()=>V();f.g=g;return f}return V}let f=()=>C(K(k[0],k[1]));f.g=k.concat(k);return f}return()=>Q("#NAME?")}return V}
function fmt(v){return v&&v.e?v.e:v==null?"0":typeof v=="number"?""+v:typeof v=="string"?JSON.stringify(v):v?"TRUE":"FALSE"}
function run(){for(let id of fs.readdirSync(IN,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name)){let wb=fs.readFileSync(IN+"/"+id+"/workbook.txt","utf8");cs={};for(let m of wb.matchAll(/(\S+)\t(.*)/g)){let k=m[1],ct=m[2],s=ct.slice(1);cs[k]=ct[0]=="="?{f:s}:ct[0]=="'"?{v:s}:ct=="TRUE"||ct=="FALSE"?{v:ct=="TRUE"}:/^-?\d+(\.\d+)?$/.test(ct)?{v:+ct}:{v:ct}}for(let k in cs){let c=cs[k];if(c.f)ED=[],T=tk(c.f),P=0,c.a=pe(),c.e=ED}cyc={};for(let f in cs){if(!cs[f].f)continue;let seen={},st=[...cs[f].e];while(st.length){let x=st.pop();if(x==f){cyc[f]=1;break}if(!seen[x])seen[x]=1,st.push(...cs[x]?.e||[])}}mem={};let o="";for(let k in cs){let c=cs[k];if(c.f){let v;try{v=C(k)}catch(e){v=e&&e.e?e:{e:"#VALUE!"}}o+=k+"\t"+fmt(v)+"\n"}}fs.mkdirSync(OU+"/"+id,{recursive:true});fs.writeFileSync(OU+"/"+id+"/values.txt",o)}}
run();
