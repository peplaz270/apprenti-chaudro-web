/* Roulage : la tôle est coupée en petits morceaux, chacun garde sa courbure. x > 0 : derrière la machine, où monte le rouleau cintreur (cotes estimées de la Bombled). */
const SIM=(()=>{const RU=40,RL=40,RR=30,D=[-.39985,.91665],DS=3,EY=210000;let RE=235;
const arr=(t,e)=>[130+D[0]*t,-120+e/2+D[1]*t],plat=e=>(90-e)/D[1],ksb=e=>3*RE/(EY*e);
/* position de la tôle : de l'encastrement (pincement) vers l'arrière puis vers l'avant */
function forme(k,L,u,ch){const n=k.length,d=L/n,P=new Array(n+1),i0=Math.max(0,Math.min(n,Math.round(u/d)));
 let x=u-i0*d,y=0,a=0;x=0;P[i0]=[u<0?u:u>L?u-L:0,0,0];x=P[i0][0];
 for(let i=i0-1;i>=0;i--){const q=(ch&&ch[i]!=null?ch[i]:k[i])*d;a+=q/2;x+=d*Math.cos(a);y+=d*Math.sin(a);a+=q/2;P[i]=[x,y,a]}
 x=P[i0][0];y=0;a=0;for(let i=i0;i<n;i++){const q=k[i]*d;a+=q/2;x-=d*Math.cos(a);y+=d*Math.sin(a);a+=q/2;P[i+1]=[x,y,-a]}return P}
/* courbure imposée entre le pincement et le rouleau cintreur */
function charge(k,L,u,t,e){const n=k.length,d=L/n,i0=Math.round(u/d),ch={};if(t<=plat(e)+.05||i0<1)return{ch,kp:0};const c=arr(t,e),m=RR+e/2,lc=Math.min(Math.hypot(...c)*1.04,u),j=Math.min(i0,Math.ceil(170/d));
 const essai=kp=>{let x=0,y=0,a=0,mi=1e9;for(let s=0;s<j;s++){const i=i0-1-s,q=Math.max(k[i],kp*(1-(s+.5)*d/lc))*d;a+=q/2;x+=d*Math.cos(a);y+=d*Math.sin(a);a+=q/2;mi=Math.min(mi,Math.hypot(x-c[0],y-c[1]));if(a>2.6)break}return mi>=m};
 if(essai(0))return{ch,kp:0};let A=0,B=1/(RU+e/2);if(essai(B))for(let q=0;q<13;q++){const M=(A+B)/2;essai(M)?B=M:A=M}
 for(let s=0;s<j;s++){const v=B*(1-(s+.5)*d/lc),i=i0-1-s;if(v>k[i])ch[i]=v}return{ch,kp:B}}
function garde(k,ch,e){const s=ksb(e);for(const i in ch){const v=ch[i]-s;if(v>k[i])k[i]=v}}
const neuve=L=>new Float32Array(Math.max(20,Math.round(L/DS)));
/* une passe entière, rouleau à la hauteur t : n images */
function passe(k0,L,e,t,ua=8,ub=L-2){const k=k0.slice(),d=L/k.length,F=[];for(let u=ua;;u=Math.min(ub,u+d)){const{ch,kp}=charge(k,L,u,t,e);garde(k,ch,e);F.push({k:k.slice(),u,ch,kp});if(u>=ub)break}return{F,k}}
/* croquage par l'arrière : le bout juste devant le pincement, le rouleau monte */
function croque(k0,L,e,t,marge=8){const k=k0.slice(),F=[],a=plat(e);for(let i=0;i<=30;i++){const T=a+(t-a)*i/30,{ch,kp}=charge(k,L,L-marge,T,e);garde(k,ch,e);F.push({k:k.slice(),u:L-marge,ch,kp,t:T})}return{F,k}}
const tourne=k=>k.slice().reverse();
/* diamètre extérieur au milieu de la tôle, et ouverture entre les bouts */
const diam=(k,e)=>{const n=k.length,a=Math.floor(n*.35),b=Math.ceil(n*.65);let s=0;for(let i=a;i<b;i++)s+=k[i];s/=b-a;return s>1e-5?2/s+e:Infinity};
const jour=(k,L)=>{const P=forme(k,L,L/2),a=P[0],b=P[P.length-1];let t=0;k.forEach(v=>t+=v*L/k.length);return{v:Math.hypot(a[0]-b[0],a[1]-b[1]),tour:t/(2*Math.PI)}};
const meplat=(k,L,K)=>{const d=L/k.length;let a=0,b=0;for(let i=0;i<k.length&&k[i]<K*.6;i++)a+=d;for(let i=k.length-1;i>=0&&k[i]<K*.6;i--)b+=d;return[a,b]};
/* hauteur du rouleau pour obtenir un diamètre extérieur donné, tôle relâchée */
const H={};function haut(Dx,e){const c=Dx+'|'+e+'|'+RE;if(H[c])return H[c];let a=plat(e),b=a+75;for(let i=0;i<14;i++){const m=(a+b)/2,q=passe(neuve(330),330,e,m).k;diam(q,e)>Dx?a=m:b=m}return H[c]=(a+b)/2}
return{set re(v){RE=v},get re(){return RE},RU,RL,RR,DS,arr,plat,ksb,forme,charge,garde,neuve,passe,croque,tourne,diam,jour,meplat,haut}})();
if(typeof module!=='undefined')module.exports=SIM;
