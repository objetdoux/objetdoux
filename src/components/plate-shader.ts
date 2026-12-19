// 위에서 본 접시와 음식을 그리는 프래그먼트 셰이더. 실제 사진이 나오기 전까지 쓰는 임시 그림이다.
// s = (마늘, 토마토, 올리브유, 빵) 각 단계의 진행 정도, 0에서 1.
export const plateShader = `precision highp float;
uniform vec2 res,ctr;uniform float R;uniform vec4 s;uniform sampler2D tex;
float H(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+1.),f.x),f.y);}
float F(vec2 p){return N(p)*.55+N(p*2.1+7.)*.28+N(p*4.3+3.)*.13+N(p*8.7)*.04;}
mat2 rot(float a){float c=cos(a),q=sin(a);return mat2(c,-q,q,c);}
const vec3 L=vec3(-.5,.55,.67);
vec3 lit(vec3 c,vec3 n,float sp,float pw){float d=dot(n,normalize(L));vec3 h=normalize(normalize(L)+vec3(0,0,1));
 return c*(vec3(.53,.515,.49)+vec3(.535,.525,.50)*clamp(d*.85+.15,0.,1.))+sp*pow(max(dot(n,h),0.),pw)*vec3(1.,.97,.9);}
vec3 bump(vec2 p,float f,float k){float e=.004;float a=F(p*f);return vec3(a-F((p+vec2(e,0))*f),a-F((p+vec2(0,e))*f),0.)*k/e;}
float bread(vec2 q){q*=rot(.5);q.y*=1.5;return pow(pow(abs(q.x),2.6)+pow(abs(q.y),2.6),1./2.6)-.58+.015*N(q*9.);}
void main(){
 vec2 p=(gl_FragCoord.xy-ctr)/R;float r=length(p);vec2 d=p/max(r,1e-4);float px=1.5/R;
 vec3 g=vec3(.561,.596,.518);g*=.97+.05*F(p*1.3)+.025*(N(p*vec2(260.,30.))+N(p*vec2(30.,260.))-1.);
 g*=1.03-.10*smoothstep(-1.5,2.2,p.x-p.y);
 float sh=1.-smoothstep(.80,1.26,length(p-vec2(.13,-.15)));g*=1.-.50*sh;
 vec3 col=g;
 if(r<1.+px){
  float sl=.62*smoothstep(.56,.86,r);sl=mix(sl,-1.5,smoothstep(.962,1.,r));
  vec3 n=vec3(-d*sl,1.);vec4 t=vec4(.5,.5,1.,1.);float inP=step(r,.625);
  t=texture2D(tex,p/1.25*.5*2.*1.+.5);t=mix(vec4(.5,.5,1.,1.),t,inP);
  vec2 tn=(t.xy-.5)*4.;n.xy+=tn;
  vec3 cr=vec3(.955,.915,.84);cr*=mix(vec3(.80,.70,.56),vec3(1.),t.z);
  cr*=.985+.03*F(p*22.);
  vec3 nn=normalize(n);
  vec3 c=lit(cr,nn,.07,9.);
  c*=1.-.16*smoothstep(.75,.5,r)*smoothstep(-.2,.9,dot(d,vec2(-.67,.74)))*smoothstep(.3,.6,r);
  // garlic
  float ga=s.x;float gm=smoothstep(.0,.05,ga*(.34-.02)-length(p-vec2(-.04,.02))+.16*(F(p*9.)-.5))*ga*(1.-s.y);
  vec3 gn=normalize(vec3(tn*.5+bump(p,34.,.05).xy,1.));c=mix(c,lit(vec3(.97,.92,.72),gn,.25,30.),gm*(.45+.4*N(p*40.)));
  // tomato pulp
  float e=.56*s.y-r+.20*(F(p*5.+2.)-.5);float tm=smoothstep(0.,.022,e)*step(.01,s.y);
  if(tm>0.){float f=F(p*13.);vec3 b=bump(p,9.,.06);vec3 tnm=normalize(vec3(tn*.45+b.xy-d*.5*smoothstep(.05,0.,e),1.));
   vec3 tc=mix(vec3(.62,.10,.045),vec3(.87,.27,.12),smoothstep(.3,.68,f));tc=mix(tc,vec3(.93,.45,.25),.35*smoothstep(.55,.8,N(p*31.)));
   vec2 sc=p*17.,id=floor(sc);vec2 o=fract(sc)-.5-(vec2(H(id),H(id+9.))-.5)*.5;o*=rot(H(id+3.)*6.28);o.x*=1.7;
   float sd=step(.60,H(id+5.))*smoothstep(.17,.11,length(o));tc=mix(tc,vec3(.93,.74,.42),sd*.85);
   float th=mix(.80,1.,smoothstep(0.,.10,e))*mix(1.,.72,smoothstep(.8,1.,t.z)*(1.-smoothstep(.1,.5,e))*.5);
   c=mix(c,lit(tc,tnm,.42,46.),tm*th);}
  // oil
  float of=F(p*3.6+11.)+.06*N(p*9.);float oe=of-.655+.0*r;float om=smoothstep(0.,.018,oe-(1.-s.z)*.4)*smoothstep(.60,.50,r)*step(.01,s.z);
  if(om>0.){vec3 on=normalize(vec3(-vec2(F((p+vec2(.01,0))*3.6+11.)-F(p*3.6+11.),F((p+vec2(0,.01))*3.6+11.)-F(p*3.6+11.))*22.,1.));
   vec3 oc=mix(c*vec3(1.12,.92,.36)+vec3(.11,.085,.0),vec3(.80,.62,.12),.34);c=mix(c,oc+.75*pow(max(dot(on,normalize(L+vec3(0,0,1.))),0.),140.),om);}
  // salt
  if(s.z>.5){vec2 sc=p*42.,id=floor(sc);float k=step(.93,H(id+2.))*step(r,.5)*smoothstep(.22,.14,max(abs(fract(sc.x)-.5),abs(fract(sc.y)-.5)));c=mix(c,vec3(.98),k*(s.z*2.-1.)*.9);}
  col=mix(c,col,smoothstep(1.-px,1.+px,r));
 }
 // clove
 {vec2 q=p-mix(vec2(1.5,1.2),vec2(.24,.22),s.x)-vec2(1.6,.9)*smoothstep(.1,.9,s.y);vec2 qs=(q-vec2(.035,-.04))*rot(-.7);q*=rot(-.7);
  float w=1.+1.3*q.y/.2*.45;float k=length(vec2(q.x*w*1.45,q.y))-.165;float ks=length(vec2(qs.x*(1.+2.9*qs.y)*1.45,qs.y))-.165;
  if(s.x>.01){col*=1.-.38*smoothstep(.045,-.03,ks);vec3 n=normalize(vec3((rot(-.7)*vec2(q.x*9.*w,q.y*5.)),1.));
   float m=smoothstep(px,-px,k);vec3 cc=mix(vec3(.96,.92,.80),vec3(.88,.80,.62),smoothstep(.05,.16,abs(q.y+.0))*.5);cc*=.96+.07*N(vec2(q.x*90.,q.y*6.));col=mix(col,lit(cc,n,.22,22.),m);}}
 // half tomato
 {vec2 q=p-mix(vec2(1.9,-.7),vec2(.50,-.26),smoothstep(.15,.9,s.y))-vec2(1.6,-.9)*smoothstep(.15,.95,s.z);
  if(s.y>.01&&s.z<.99){col*=1.-.45*smoothstep(.07,-.05,length(q-vec2(.06,-.07))-.33);float a=atan(q.y,q.x),l=length(q),rr=.33+.008*cos(a*5.+.6);
   vec3 tc=mix(vec3(.90,.36,.22),vec3(.80,.17,.09),smoothstep(.20,.31,l));tc=mix(tc,vec3(.96,.62,.46),.6*smoothstep(.10,.0,l));
   float sg=abs(fract(a/6.2832*5.+.1)-.5)*2.;float ch=smoothstep(.014,-.006,max(abs(l-.19)-.075,(sg-.74)*l*.62));
   vec3 gel=mix(vec3(.72,.16,.05),vec3(.86,.38,.10),N(q*26.));
   float k5=a/6.2832*30.+3.*.1,id=floor(k5);vec2 o=vec2((fract(k5)-.5)*l*.209,l-.185-.045*(H(vec2(id,3.))-.5)*2.);gel=mix(gel,vec3(.96,.80,.50),smoothstep(1.,.8,length(o/vec2(.0085,.018))));tc=mix(tc,gel,ch);vec3 n=normalize(vec3(bump(q,7.,.03).xy+q/max(l,.01)*smoothstep(.30,.335,l)*1.4,1.));
   col=mix(col,lit(mix(tc,vec3(.66,.07,.04),smoothstep(.312,.322,l)),n,.35,40.),smoothstep(px,-px,l-rr));}}
 // bread
 if(s.w>.01){vec2 q=p-mix(vec2(1.7,-1.5),vec2(.02,-.0),s.w);float k=bread(q),ks=bread(q-vec2(.05,-.06));
  col*=1.-.50*smoothstep(.06,-.05,ks);
  if(k<px){float po=F(q*16.);vec3 cb=mix(vec3(.93,.79,.54),vec3(.80,.56,.28),smoothstep(.45,.75,F(q*4.)));cb*=mix(.62,1.,smoothstep(.28,.42,po));
   vec3 b=bump(q,12.,.05);vec2 gk=vec2(bread(q+vec2(.01,0))-k,bread(q+vec2(0,.01))-k)*100.;
   vec3 n=normalize(vec3(b.xy+gk*smoothstep(-.045,0.,k)*.9,1.));vec3 c=lit(cb,n,.03,10.);
   c=mix(c,lit(vec3(.52,.27,.10)*(.85+.4*N(q*30.)),n,.06,14.),smoothstep(-.040,-.022,k));
   float e=-k-.055+.13*(F(q*7.+4.)-.55);float m=smoothstep(0.,.02,e);float f=F(q*14.+5.);vec3 tc=mix(vec3(.66,.11,.05),vec3(.90,.32,.15),smoothstep(.3,.68,f));
   vec2 sc=q*18.,id=floor(sc);vec2 o=fract(sc)-.5-(vec2(H(id),H(id+9.))-.5)*.5;o*=rot(H(id+3.)*6.28);o.x*=1.7;tc=mix(tc,vec3(.94,.76,.44),step(.62,H(id+5.))*smoothstep(.17,.11,length(o))*.85);
   vec3 tl=lit(tc,normalize(vec3(bump(q,9.,.06).xy,1.)),.40,44.);tl=mix(tl,tl*vec3(1.1,.95,.5)+vec3(.12,.09,0.),smoothstep(.64,.67,F(q*4.+21.)));
   c=mix(c,tl,m*mix(.82,1.,f));
   vec2 z=q*40.;if(k<-.08&&H(floor(z)+2.)>.95)c=mix(c,vec3(.98),smoothstep(.22,.14,max(abs(fract(z.x)-.5),abs(fract(z.y)-.5)))*.85);
   col=mix(col,c,smoothstep(px,-px,k));}}
 gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1.)),1.);
}`;
