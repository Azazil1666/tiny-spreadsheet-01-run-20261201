import{mkdirSync as m,readdirSync as r,readFileSync as f,writeFileSync as w}from'node:fs'
var I=process.env.MAKEFUN_INPUT_DIR??'/input',W=process.env.MAKEFUN_OUTPUT_DIR??'/output',z='#VALUE!',q='#N/A',u='#NUM!',rf='#REF!',d0='#DIV/0!',nm='#NAME?',ci='#CIRC!',NA=(a,l,h)=>{if(a.length<l|a.length>h)throw z},N=v=>{
if(typeof v!='string')return v==null?0:typeof v=='boolean'?v?1:0:v
var m=/^\s*([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*(%?)$/i.exec(v)
if(!m)throw z
return +m[1]/(m[2]?100:1)}
var T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'',B=v=>{
if(typeof v=='string'){var s=v.toUpperCase();if(s=='TRUE')return true;if(s=='FALSE')return false;throw z}
return v==null?false:typeof v=='boolean'?v:v!=0}
var CM=(a,b)=>(typeof a=='string'&&typeof b=='string'?(a=a.toLowerCase())<(b=b.toLowerCase()):a<b)?-1:(a>b?1:0)
var CP=(a,b,o)=>{
if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false
if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false
var r=typeof a==typeof b?CM(a,b):typeof a=='number'?-1:typeof a=='boolean'?1:typeof b=='boolean'?-1:1
return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
var X=/"((?:[^"]|"")*)"|([\d.]+)|([A-Za-z$][\w$]*)|(<>|[<>=]=?|[+*/^&%(),:-])/g,F=/^\$?([A-Z])\$?(\d+)$/,Q=o=>['=<>','&','+-','*/','^'].findIndex(s=>s.includes(o[0])),Z,P=s=>{
Z=new Set
var t=[]
for(var m of s.matchAll(X))t.push(m[1]!=null?[0,m[1].replace(/""/g,'"')]:m[2]?[0,+m[2]]:m[3]?[1,m[3]]:[2,m[4]])
var p=0,o=(...v)=>{var x=t[p];return x&&x[0]==2&&v.includes(x[1])},R2=x=>{var y=F.exec(x);if(!y)throw 0;return[y[1].charCodeAt(0)-65,+y[2]]},ex=l=>{
var a=sg(),x,y2
while((x=t[p])&&x[0]==2&&(y2=Q(x[1]))>=l){
p++
let o1=x[1],L1=a,R1=ex(y2+1)
a=()=>O(o1,L1(),R1())}
return a}
var sg=()=>{
var x=t[p]
if(!x||x[0]!=2||x[1]!='-'&&x[1]!='+')return at()
p++
var a=sg()
return x[1]=='-'?()=>U('-',a()):a}
var at=()=>{
var x=t[p],a
if(x[0]==0){p++;a=()=>x[1]}else if(x[0]==2&&x[1]=='('){p++;a=ex(0);p++}else if(x[0]!=1)throw 0
else{
p++
var y=x[1].toUpperCase()
if(y=='TRUE'||y=='FALSE'){a=()=>y=='TRUE'}else if(F.test(y)){
var c1=R2(y),c2=c1
if(o(':')){p++;if(t[p][0]!=1)throw 0;c2=R2(t[p][1].toUpperCase());p++}
var a1=Math.min(c1[0],c2[0]),b1=Math.max(c1[0],c2[0]),c3=Math.min(c1[1],c2[1]),d1=Math.max(c1[1],c2[1])
for(var j=c3;j<=d1;j++)for(var i=a1;i<=b1;i++)Z.add(i*1000+j)
a=c1[0]==c2[0]&&c1[1]==c2[1]?()=>V(a1*1000+c3):()=>{throw z}
a.r=[a1,b1,c3,d1]}else if(o('(')){
p++
var A1=[]
while(!o(')')){A1.push(ex(0));if(!o(','))break;p++}
p++
var F1=M[y.slice(-3)]
a=F1?()=>F1(A1,y):()=>{throw nm}}else a=()=>{throw nm}}
while(o('%')){p++;let L1=a;a=()=>U('%',L1())}
return a}
return ex(0)}
var F2=s=>s[0]==="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,C,K=(k,t)=>{var c=C[k];if(!c)return null;if(c.v===undefined)c.v=c.f?(()=>{try{return c.f()}catch(e){return{e}}})():c.l;var v=c.v;if(t&&v&&v.e)throw v.e;return v},V=k=>K(k,1),O=(o,a,b)=>{
if(o=='&')return T(a)+T(b)
if(!'+-*/^'.includes(o))return CP(a,b,o)
var x=N(a),y=N(b)
if(o=='/'&&!y)throw d0
if(o=='^'&&!x){if(!y)throw u;if(y<0)throw d0}
var r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:Math.pow(x,y)
if(!isFinite(r))throw u
return r}
var U=(o,a)=>{var x=N(a);return o=='-'?0-x:o=='%'?x/100:x},A=(a,n)=>{
var C2=n=='COUNT',K2=n=='CONCAT',s=0,c=0,mi=1/0,ma=-1/0,k='',pu=x=>{s+=x;c++;if(x<mi)mi=x;if(x>ma)ma=x}
for(var e of a){
if(e.r){
for(var j=e.r[2];j<=e.r[3];j++)for(var i=e.r[0];i<=e.r[1];i++){
var v=K(i*1000+j),nu=typeof v=='number'
if(C2){nu&&c++;continue}
if(v&&v.e)throw v.e
if(K2){k+=T(v);continue}
nu&&pu(v)}}else if(C2){try{var v2=e();if(v2!=null){N(v2);c++}}catch{}}else{var v3=e();if(K2){k+=T(v3);continue}pu(N(v3))}}
if(K2)return k
if(C2)return c
if(n[0]=='M')return n[1]=='I'?c?mi:0:c?ma:0
if(!isFinite(s))throw u
if(n[2]=='M')return s
if(!c)throw d0
return s/c}
var L=(a,n)=>{
if(n[2]=='N'){NA(a,1,1);return T(a[0]()).length}
NA(a,0,2)
var s=T(a[0]()),k=a.length>1?Math.trunc(N(a[1]())):1
if(k<0)throw z
return n[0]=='L'?s.slice(0,k):s.slice(Math.max(0,s.length-k))}
var J=a=>{
NA(a,2,3)
return B(a[0]())?a[1]():a.length>2?a[2]():false}
var Y=s=>{if(!isFinite(s)||s<61||s>2958465)throw u;return s},D=(a,n)=>{
if(n[3]=='E'){
NA(a,3,3)
var y=a.map(e=>Math.trunc(N(e())))
if(y[0]<1900||y[0]>9999)throw u
return Y(Date.UTC(y[0],y[1]-1,y[2])/864e5+25569)}
NA(a,1,1)
var s=Math.floor(N(a[0]())),t=new Date((Y(s)-25569)*864e5)
return n=='YEAR'?t.getUTCFullYear():n=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()}
var G=n=>Math.trunc(N(n())),H=(v,r,t)=>{
var b=-1,n=-1
for(var j=r[2];j<=r[3];j++)for(var i=r[0];i<=r[1];i++){
n++
var x=K(i*1000+j)
if(x==null||typeof x!=typeof v)continue
var c=CM(x,v)
if(!t){if(!c)return n;continue}
if(t*c>0)return b
b=n}
return b}
var S=(a,n)=>{
var ix=n=='INDEX',mt=n=='MATCH',L=a.length
if(ix){
NA(a,2,3)
var t=a[0]
if(!t.r)throw z
var r=t.r,h=r[3]-r[2]+1,k=r[1]-r[0]+1,i=G(a[1]),c=1
if(L==2){if(h==1&&k>1){c=i;i=1}}else c=G(a[2])
if(i<1||c<1)throw z
if(i>h||c>k)throw rf
return V((r[0]+c-1)*1000+r[2]+i-1)}
NA(a,mt?2:3,mt?3:4)
var v=a[0]()
if(v==null)throw q
var t1=a[1]
if(!t1.r)throw z
var r1=t1.r,ty,c2,k2=r1[1]-r1[0]+1
if(mt){
ty=a.length>2?Math.sign(G(a[2])):1
if(r1[3]>r1[2]&&k2>1)throw q}else{
c2=G(a[2])
if(c2<1)throw z
if(c2>k2)throw rf
ty=a.length>3&&!B(a[3]())?0:1}
var i2=H(v,mt?r1:[r1[0],r1[0],r1[2],r1[3]],ty)
if(i2<0)throw q
return mt?i2+1:V((r1[0]+c2-1)*1000+r1[2]+i2)}
var M={SUM:A,AGE:A,MIN:A,MAX:A,UNT:A,CAT:A,EFT:L,GHT:L,LEN:L,ATE:D,EAR:D,NTH:D,DAY:D,KUP:S,TCH:S,DEX:S,IF:J},R=t=>{
C={}
var fc=[]
for(var ln of t.split('\n')){
var g=/^([A-Z])(\d+)\t(.*)$/.exec(ln)
if(!g)continue
var k=(g[1].charCodeAt(0)-65)*1000+ +g[2],s=g[3],c={k,n:g[1]+g[2]}
C[k]=c
if(s[0]=='='){try{c.f=P(s.slice(1))}catch{c.f=()=>{throw z}}c.s=Z;fc.push(c)}else c.l=F2(s)}
for(var c5 of fc){
var st=[...c5.s],sn=new Set
while(st.length){
var x=st.pop()
if(x==c5.k){c5.v={e:ci};break}
if(sn.has(x))continue
sn.add(x)
var y=C[x]
if(y&&y.f)st.push(...y.s)}}
var o=''
for(var c6 of fc){var v=K(c6.k);o+=c6.n+'\t'+(v==null?'0':v.e?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v?''+v:'0')+'\n'}
return o}
for(var id of r(I)){
var s=''
try{s=R(f(I+'/'+id+'/workbook.txt','utf8'))}catch{}
m(W+'/'+id,{recursive:true})
w(W+'/'+id+'/values.txt',s)}
