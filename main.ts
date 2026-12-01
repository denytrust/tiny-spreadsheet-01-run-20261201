import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env,D0=-22091616e5,LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},CM={'=':'==0','<>':'!=0','<':'<0','>':'>0','<=':'<=0','>=':'>=0'},E=c=>({e:c}),isE=x=>x&&x.e,isR=x=>x&&x.g,K=c=>{throw E(c)},V=x=>{if(isE(x))K(x.e);if(isR(x))K('#VALUE!');},Z=t=>typeof t=='number'?0:typeof t=='string'?'':!1;
let cells;
function n(x){
V(x);
if(x===void 0)return 0;
if(typeof x=='number')return x;
if(typeof x=='boolean')return x?1:0;
x=x.trim();
if(!/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?%?$/.test(x))K('#VALUE!');
return x.endsWith('%')?+x.slice(0,-1)/100:+x;
}
function s(x){
V(x);
if(x===void 0)return '';
if(typeof x=='string')return x;
if(typeof x=='boolean')return x?'TRUE':'FALSE';
return ''+Number(x.toPrecision(15));
}
function b(x){
V(x);
if(x===void 0)return!1;
if(typeof x=='boolean')return x;
if(typeof x=='number')return x!==0;
x=x.toLowerCase();
return x=='true'?!0:x=='false'?!1:K('#VALUE!');
}
function tp(x){return typeof x=='number'?0:typeof x=='string'?1:2;}
function c(x,y){
V(x);V(y);
if(x===void 0)x=Z(y);
if(y===void 0)y=Z(x);
let i=tp(x),j=tp(y);
if(i!=j)return i<j?-1:1;
if(i==1){x=x.toLowerCase();y=y.toLowerCase();}
if(i<2)return x<y?-1:x>y?1:0;
return x===y?0:x?1:-1;
}
function a(o,x,y){
x=n(x),y=n(y);
let r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?y?x/y:K('#DIV/0!'):x**y;
if(o=='^'&&(x==0&&y==0||r!=r))K('#NUM!');
if(o=='^'&&x==0&&y<0)K('#DIV/0!');
if(!isFinite(r))K('#NUM!');
return r;
}
function T(s){
s=s.replace(/\$/g,'');
let t=[],re=/\s+|(\d+\.?\d*)|"([^"]*(?:""[^"]*)*)"|([A-Za-z]+)(\d*)|(<=|>=|<>|[<>=&+\-*/^%(),:])/g,m;
while(m=re.exec(s)){
if(m[1])t.push(['n',+m[1]]);
else if(m[2]!=null)t.push(['s',m[2].replace(/""/g,'"')]);
else if(m[3]){
let u=m[3].toUpperCase();
if(m[4])t.push(['r',u.charCodeAt(0)-64,+m[4]]);
else t.push(u=='TRUE'?['b',!0]:u=='FALSE'?['b',!1]:['w',u]);
}
else if(m[5])t.push(['o',m[5]]);
}
return t;
}
function P(src,rf){
let t=T(src),p=0;
function q(){return t[p];}
function nx(){return t[p++];}
function o(x){let y=q();return y&&y[0]=='o'&&y[1]==x;}
function pr(m){
let l=un();
for(;;){
let y=q();
if(!y||y[0]!='o')break;
let v=LV[y[1]];
if(v==null||v<m)break;
nx();
let r=pr(v+1),op=y[1];
l=op=='&'?'s('+l+')+s('+r+')':CM[op]?'c('+l+','+r+')'+CM[op]:"a('"+op+"',"+l+","+r+")";
}
return l;
}
function un(){
if(o('-')||o('+'))return(nx()[1]=='-'?'-n(':'+n(')+un()+')';
let e=pm();
while(o('%')){nx();e='n('+e+')/100';}
return e;
}
function pm(){
let y=nx();
if(!y)throw 0;
if(y[0]=='n')return ''+y[1];
if(y[0]=='s')return JSON.stringify(y[1]);
if(y[0]=='b')return y[1]?'!0':'!1';
if(y[0]=='r'){
let s='g('+y[1]+','+y[2]+')',nd=['r',y[1],y[2]];
if(o(':')){
nx();
let z=nx();
if(!z||z[0]!='r')throw 0;
s='R('+y[1]+','+y[2]+','+z[1]+','+z[2]+')';
nd=['g',y[1],y[2],z[1],z[2]];
}
rf.push(nd);
return s;
}
if(y[0]=='o'&&y[1]=='('){
let e=pr(0);
if(!o(')'))throw 0;
nx();
return '('+e+')';
}
if(y[0]=='w'){
if(o('(')){
nx();
let as=[];
if(!o(')')){
as.push('()=>'+pr(0));
while(o(',')){nx();as.push('()=>'+pr(0));}
}
if(!o(')'))throw 0;
nx();
return "F('"+y[1]+"',"+as.join(',')+")";
}
return "E('#NAME?')";
}
throw 0;
}
let a=pr(0);
if(p<t.length)throw 0;
return a;
}
function R(a,b,c,d){return{g:[a,b,c,d]};}
function q(a){
let b=a.g||(a[0]=='r'?[a[1],a[2],a[1],a[2]]:a.slice(1));
return[Math.min(b[0],b[2]),Math.min(b[1],b[3]),Math.max(b[0],b[2]),Math.max(b[1],b[3])];
}
function r(a){
let o=[],z=q(a);
for(let y=z[1];y<=z[3];y++)for(let x=z[0];x<=z[2];x++)o.push(g(x,y));
return o;
}
function k(list,val,ty){
let j=-1;
for(let i=0;i<list.length;i++){
let u=list[i];
if(u===void 0||isE(u))continue;
if(tp(u)!=tp(val))continue;
let d=c(u,val);
if(!ty){if(!d)return i;}
else{if(ty==1?d>0:d<0)break;j=i;}
}
return j;
}
function A(args){
let ns=[];
for(let a of args)for(let u of isR(a)?r(a):[n(a)]){
V(u);
if(typeof u=='number')ns.push(u);
}
return ns;
}
function C(ts){
let m=0;
for(let t of ts){
let u;
try{u=t();}catch{continue;}
if(u===void 0)continue;
if(isR(u)){for(let v of r(u))if(typeof v=='number')m++;}
else{try{n(u);m++;}catch{}}
}
return m;
}
function F(fn,...ts){
if(fn=='IF'){
let x=b(ts[0]());
return x?ts[1]?ts[1]():K('#VALUE!'):ts[2]?ts[2]():!1;
}
if(fn=='COUNT')return C(ts);
let a=ts.map(t=>t());
switch(fn){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{
let ns=A(a);
if(fn[0]=='M')return ns.length?Math[fn.toLowerCase()](...ns):0;
let z=0;
for(let x of ns)z+=x;
if(!isFinite(z))K('#NUM!');
return fn=='SUM'?z:ns.length?z/ns.length:K('#DIV/0!');
}
case 'CONCAT':{
let o='';
for(let v of a)for(let u of isR(v)?r(v):[v]){
V(u);
o+=s(u);
}
return o;
}
case 'LEFT':case 'RIGHT':{
let o=s(a[0]),w=a.length>1?n(a[1])|0:1;
if(w<0)K('#VALUE!');
return fn=='LEFT'?o.slice(0,w):w?o.slice(-w):'';
}
case 'LEN':return s(a[0]).length;
case 'DATE':{
let y=n(a[0])|0,m=n(a[1])|0,d=n(a[2])|0;
if(y<1900||y>9999)K('#NUM!');
let z=(Date.UTC(y,m-1,d)-D0)/864e5;
if(!(z>=61&&z<=2958465))K('#NUM!');
return z;
}
case 'YEAR':case 'MONTH':case 'DAY':{
let u=n(a[0])|0;
if(!(u>=61&&u<=2958465))K('#NUM!');
let d=new Date(D0+u*864e5);
return fn=='YEAR'?d.getUTCFullYear():fn=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();
}
case 'VLOOKUP':return L(a,1);
case 'MATCH':return L(a,0);
case 'INDEX':{
let rng=a[0];
if(!isR(rng))K('#VALUE!');
let z=q(rng),h=z[3]-z[1]+1,w=z[2]-z[0]+1,row,col;
if(a.length>2){
row=n(a[1])|0;col=n(a[2])|0;
}else{
let u=n(a[1])|0;
if(h==1&&w>1){row=1;col=u;}else{row=u;col=1;}
}
if(row<1||col<1)K('#VALUE!');
if(row>h||col>w)K('#REF!');
return g(z[0]+col-1,z[1]+row-1);
}
default:K('#NAME?');
}
}
function L(a,vl){
let val=a[0];
if(isE(val))K(val.e);
if(val===void 0)K('#N/A');
let t=a[1];
if(!isR(t))K('#VALUE!');
let z=q(t);
if(vl){
let col=n(a[2])|0;
let ap=!0;
if(a[3]!==void 0)ap=b(a[3]);
if(col<1)K('#VALUE!');
if(col>z[2]-z[0]+1)K('#REF!');
let list=[];
for(let y=z[1];y<=z[3];y++)list.push(g(z[0],y));
let j=k(list,val,ap?1:0);
if(j<0)K('#N/A');
return g(z[0]+col-1,z[1]+j);
}
let ty=1;
if(a[2]!==void 0){let u=n(a[2])|0;ty=u>0?1:u<0?-1:0;}
let h=z[3]-z[1]+1,w=z[2]-z[0]+1;
if(h>1&&w>1)K('#N/A');
let j=k(r(t),val,ty);
if(j<0)K('#N/A');
return j+1;
}
function g(x,y){
let u=cells.get(x+','+y);
if(!u)return;
if(!u.f)return u.v;
return e(u);
}
function e(u){
if(u.circ)return E('#CIRC!');
if(u.done)return u.v;
u.done=1;
let w;
try{w=eval(u.js);}catch(err){w=err.e?err:E('#VALUE!');}
if(isR(w))w=E('#VALUE!');
u.v=w;
return w;
}
function f(w){
if(w===void 0)return '0';
if(typeof w=='number')return ''+(w||0);
if(typeof w=='string')return JSON.stringify(w);
if(typeof w=='boolean')return w?'TRUE':'FALSE';
return w.e;
}
function S(wb){
cells=new Map();
let forms=[];
for(let m of wb.matchAll(/^([A-Z])(\d+)\t(.*)$/gm)){
let ref=m[1]+m[2],ct=m[3],z=m[1].charCodeAt(0)-64;
if(ct[0]=='='){
let refs=[],js;
try{js=P(ct.slice(1),refs);}catch{js="E('#VALUE!')";refs=[];}
let cell={f:1,js,refs,circ:0,done:0,v:void 0,i:forms.length};
cells.set(z+','+m[2],cell);
forms.push([ref,cell]);
}else{
let u=ct[0]=="'"?ct.slice(1):ct=='TRUE'?!0:ct=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
cells.set(z+','+m[2],{f:0,v:u});
}
}
for(let i=0;i<forms.length;i++){
let seen=[i],st=[i],hit=0;
while(st.length&&!hit){
let u=st.pop();
for(let a of forms[u][1].refs){
let z=q(a);
for(let y=z[1];y<=z[3];y++)for(let x=z[0];x<=z[2];x++){
let c=cells.get(x+','+y);
if(c&&c.f){
let w=c.i;
if(w==i)hit=1;else if(!seen.includes(w))seen.push(w),st.push(w);
}
}
}
}
if(hit)forms[i][1].circ=1;
}
return forms.map(w=>w[0]+'\t'+f(e(w[1]))).join('\n')+'\n';
}
for(let id of fs.readdirSync(IN))try{
fs.mkdirSync(OUT+'/'+id,{recursive:true});
fs.writeFileSync(OUT+'/'+id+'/values.txt',S(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')));
}catch{}
