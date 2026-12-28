/**
 * The landscape behind the homepage, drawn live by the visitor's graphics chip.
 * One number moves it: 0 Himalaya, 1 Ganga valley, 2 desert, 3 Gulf city at night.
 * Everything is drawn from maths, so there is no picture to load or licence.
 * If the browser cannot draw it quickly, start() returns null and the still pictures stay.
 */
const SCENE = `precision highp float;
uniform vec2 uSize; uniform float uTime; uniform float uAt; uniform vec2 uPointer; uniform float uRtl;
float hash(float n){return fract(sin(n*127.1)*43758.5453);}
float hash2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(hash(i),hash(i+1.),f);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
float fbm(float x){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(x);x=x*2.03+17.7;a*=.5;}return s;}
float fbm2(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise2(p);p=p*2.03+7.3;a*=.5;}return s;}
float ridge(float x){float s=0.,a=.55;for(int i=0;i<6;i++){float n=1.-abs(2.*noise(x)-1.);s+=a*n*n;x=x*2.07+31.3;a*=.46;}return s;}
// how much of each place is present: Himalaya, Ganga valley, desert, Gulf city
vec4 place(float p){return vec4(1.-smoothstep(.0,1.,p),smoothstep(0.,1.,p)*(1.-smoothstep(1.,2.,p)),smoothstep(1.,2.,p)*(1.-smoothstep(2.,3.,p)),smoothstep(2.,3.,p));}
// height of layer d (0 far, 1 near) for each place
float gShift=0.;float gLow=1.;
float peaks(float x,float d){float h=ridge((x-gShift)*mix(.85,1.5,d)+d*43.);return mix(.40,.02,d)+h*mix(.44,.22,d)*mix(gLow,1.,d*.8);}
float hills(float x,float d){float h=fbm(x*mix(.9,1.3,d)+d*61.+4.);float v=abs(x-.35)*mix(.10,.34,d);return mix(.36,.0,d)+h*mix(.34,.22,d)+v*mix(.4,.9,d)-.05+.006*noise(x*210.)*smoothstep(.45,1.,d);}
float dunes(float x,float d){float k=x*mix(.8,.62,d)+d*7.3+.35;float f=fract(k);float s=f<.68?smoothstep(0.,.68,f):1.-smoothstep(.68,1.,f)*.98;return mix(.31,.03,d)+s*mix(.09,.20,d)*(.55+.45*hash(floor(k)+d*9.))+.03*noise(x*1.7+d*5.);}
float city(float x,float d,out vec2 cell){float w=mix(26.,10.,d);float k=x*w+d*37.;float i=floor(k),f=fract(k);float r=hash(i+d*13.);float mask=step(.06,f)*step(f,.94-.25*step(.6,hash(i*3.1)));float cx=(i+.5-d*37.)/w;float bump=exp(-pow((cx-uAt*mix(.05,.42,d)*1.15-.28)*1.35,2.));
  float h=mix(.29,.23,d)+mask*(.04+.27*r*r*bump+.05*r)*mix(1.,.62,d);
  float sp=step(.80,hash(i*7.7+d))*step(abs(f-.45),.028);h+=sp*.13*bump*bump;
  cell=vec2(i,f);return h;}
float gFlat=1.;
vec3 sky(vec2 u,vec4 w,vec2 sun,float asp){
  vec3 top=w.x*vec3(.075,.12,.30)+w.y*vec3(.07,.27,.40)+w.z*vec3(.26,.24,.44)+w.w*vec3(.018,.030,.085);
  vec3 mid=w.x*vec3(.50,.36,.53)+w.y*vec3(.36,.62,.68)+w.z*vec3(.86,.47,.34)+w.w*vec3(.085,.11,.27);
  vec3 low=w.x*vec3(1.0,.66,.43)+w.y*vec3(.90,.90,.76)+w.z*vec3(1.,.74,.44)+w.w*vec3(.42,.25,.42);
  float y=clamp((u.y-.28)/.72,0.,1.);
  vec3 c=mix(low,mid,smoothstep(0.,.42,y));c=mix(c,top,smoothstep(.28,1.,y));
  vec2 q=vec2((u.x-sun.x)*asp,(u.y-sun.y)*gFlat);float r=length(q);
  vec3 sc=w.x*vec3(1.,.80,.56)+w.y*vec3(1.,.97,.85)+w.z*vec3(1.,.90,.66)+w.w*vec3(.92,.94,1.);
  c+=sc*(exp(-r*mix(5.,9.,w.w))*mix(.55,.14,w.w));
  float rad=(.046+.012*w.z-.012*w.w)*mix(.72,1.,smoothstep(.5,1.2,asp));c=mix(c,sc*1.05,smoothstep(rad+.0025,rad-.0025,r));
  float cl=fbm2(vec2(u.x*asp*1.6+uTime*.006,u.y*6.5));cl=smoothstep(.50,.86,cl)*smoothstep(.45,.75,u.y)*(1.-smoothstep(.86,1.,u.y)*.5);
  c=mix(c,mix(low,sc,.35),cl*(.34*w.x+.42*w.y+.16*w.z+.05*w.w));
  vec2 g=floor(vec2(u.x*asp,u.y)*150.);float st=step(.9965,hash2(g))*(.5+.5*sin(uTime*1.2+hash2(g+3.)*40.));
  c+=st*smoothstep(.45,.9,u.y)*(w.w*.8+w.x*.28);
  return c;}
vec3 land(vec2 u,vec4 w,float asp,float water){
  vec2 sun=vec2(w.x*mix(mix(.86,.72,smoothstep(1.5,.9,asp)),.17,uRtl*step(1.2,asp))+w.y*.76+w.z*.70+w.w*.80,w.x*.565+w.y*.80+w.z*.60+w.w*.83);
  vec3 c=sky(u,w,sun,asp);
  vec3 haze=w.x*vec3(.98,.66,.50)+w.y*vec3(.84,.92,.88)+w.z*vec3(1.,.78,.52)+w.w*vec3(.30,.22,.42);
  vec3 near=w.x*vec3(.055,.060,.155)+w.y*vec3(.030,.135,.125)+w.z*vec3(.47,.215,.115)+w.w*vec3(.012,.018,.050);
  for(int i=0;i<6;i++){
    float d=float(i)/5.;float par=mix(.05,.42,d);gLow=mix(1.,mix(.55,1.,smoothstep(.18,.62,u.x)),smoothstep(1.1,1.5,asp));
    float x=(u.x-.5)*asp+uAt*par*1.15+uPointer.x*.03*d+uTime*.0016*(1.-d);
    vec2 cell;float hc=0.;if(w.w>.002)hc=city(x,d,cell);
    float h=0.;if(w.x>.002)h+=w.x*peaks(x,d);if(w.y>.002)h+=w.y*hills(x,d);if(w.z>.002)h+=w.z*dunes(x,d);h+=w.w*hc;
    h+=uPointer.y*.012*d;
    float e=1.5/uSize.y;float a=smoothstep(h+e,h-e,u.y);
    if(a>0.){
      float depth=h-u.y;
      vec3 b=mix(mix(mix(haze,vec3(.43,.35,.55),w.x),near,.24),near,pow(d,.72));
      if(w.x>.002){float kx=mix(.85,1.5,d);float tex=fbm2(vec2(x*9.,u.y*15.)+d*20.);float run=fbm2(vec2(x*34.+tex*2.5,u.y*13.)+d*31.);
        float at=x+(tex-.5)*.10+(run-.5)*.03;float s=ridge((at-gShift+.014)*kx+d*43.)-ridge((at-gShift-.014)*kx+d*43.);float lit=smoothstep(-.09,.11,-s*mix(1.,.8,d)+(run-.5)*.10);
        float alt=u.y-mix(.40,.20,d);float snow=smoothstep(-.02,.085,alt+(run-.5)*.17-depth*.32)*(1.-smoothstep(.42,.78,d));
        vec3 sn=mix(vec3(.35,.34,.60),vec3(1.,.80,.68),lit);vec3 rk=b*mix(.80,1.12,lit)+vec3(.26,.10,.06)*lit*(1.-d);b=mix(b,mix(rk,sn,snow*.92),w.x);}
      if(w.y>.002){float tex=fbm2(vec2(x*26.,u.y*40.)+d*9.);b+=w.y*(tex-.45)*mix(vec3(.05,.08,.06),vec3(.06,.10,.05),d);b+=w.y*vec3(.10,.11,.03)*smoothstep(.05,0.,depth)*(1.-d*.6);}
      if(w.z>.002){float k=x*mix(.8,.62,d)+d*7.3+.35;float f=fract(k-depth*.62-.035*sin(depth*26.+k*2.));float shade=smoothstep(.668,.692,f)*(1.-smoothstep(.80,1.,f)*.96);
        vec3 lt=mix(vec3(1.,.74,.46),vec3(.86,.47,.25),d),dk=mix(vec3(.88,.56,.40),vec3(.33,.135,.10),d);float rip=.5+.5*sin((depth*95.+noise2(vec2(x*7.,depth*20.))*7.));
        vec3 sand=mix(lt,dk,shade)+(rip-.5)*.035*d;b=mix(b,sand,w.z);}
      if(w.w>.002){float wy=floor(u.y*mix(150.,86.,d));float wx=floor(cell.y*mix(5.,9.,d));float on=step(.60,hash2(vec2(cell.x*9.+wx,wy+d*50.)));float gx=fract(cell.y*mix(5.,9.,d)),gy=fract(u.y*mix(150.,86.,d));
        float win=on*step(.22,gx)*step(gx,.78)*step(.30,gy)*step(gy,.75);float up=smoothstep(.235,.27,u.y)*step(.004,depth);
        vec3 lc=mix(vec3(1.,.74,.40),vec3(.70,.84,1.),step(.78,hash(cell.x*5.+d)));b+=w.w*win*up*lc*mix(.42,.85,d);}
      float mist=smoothstep(0.,mix(.20,.46,d),depth);
      vec3 mc=mix(haze,near,.10+.45*d);b=mix(b,mc,mist*mix(.80,.34,d)*(1.-.55*w.z)*(1.-.35*w.w));
      c=mix(c,b,a);
    }
  }
  return c;}
void main(){
  vec2 u=gl_FragCoord.xy/uSize;float asp=uSize.x/uSize.y;vec4 w=place(uAt);
  float narrow=smoothstep(1.1,.6,asp);u.y=mix(u.y,u.y*1.16,narrow);gFlat=mix(1.,1./1.16,narrow);gShift=mix(.40,.03,smoothstep(1.5,.9,asp));
  float bank=(w.y*(.165+.02*sin(u.x*3.1+1.)+.05*(u.x-.5))+w.w*.235)/max(w.y+w.w,.001);
  float wet=smoothstep(.30,.9,w.y+w.w);bank*=wet;
  vec3 c;
  if(u.y<bank){float k=(bank-u.y);float rp=(noise2(vec2(u.x*asp*18.+uTime*.25,k*150./(.25+k*6.)-uTime*.9))-.5);
    vec2 m=vec2(u.x+rp*.018*(.4+k*5.),bank+k*1.25+rp*.02);c=land(m,w,asp,1.);
    vec3 tint=w.y*vec3(.20,.47,.46)+w.w*vec3(.03,.045,.12);c=mix(c*.86,tint/max(w.y+w.w,.001),.30+.35*smoothstep(0.,.2,k)*(1.-w.w*.5));
    c+=smoothstep(.36,.5,rp)*.10*(1.-smoothstep(0.,.16,k))*vec3(1.,.95,.85);
    c=mix(c,vec3(1.,.97,.9),smoothstep(.004,0.,k)*.25*w.y);
  }else c=land(u,w,asp,0.);
  float vg=smoothstep(1.35,.35,length((gl_FragCoord.xy/uSize-.5)*vec2(1.,.9)));c*=mix(.80,1.,vg);
  c+=(hash2(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.018;
  gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.96)),1.);
}
`;

export type Landscape = {
  /** Where on the journey to draw, 0 to 3. */
  at: number;
  pointer: [number, number];
  resize: () => void;
  stop: () => void;
};

export function startLandscape(canvas: HTMLCanvasElement, onSlow: () => void): Landscape | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return null;

  const shader = (type: number, source: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vertex = shader(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}");
  const fragment = shader(gl.FRAGMENT_SHADER, SCENE);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "uSize");
  const time = gl.getUniformLocation(program, "uTime");
  const place = gl.getUniformLocation(program, "uAt");
  const rtl = gl.getUniformLocation(program, "uRtl");
  const point = gl.getUniformLocation(program, "uPointer");

  /** Share of the full size that is drawn. It drops by itself on slower phones. */
  let quality = canvas.clientWidth < 700 ? 1.1 : 0.85;
  let frame = 0;
  let last = 0;
  let drawnAt = -1;
  let slow = 0;
  let count = 0;
  let live = true;
  let visible = true;
  const eased: [number, number] = [0, 0];

  const scene: Landscape = {
    at: 0,
    pointer: [0, 0],
    resize: () => {
      canvas.width = Math.max(2, Math.round(canvas.clientWidth * quality));
      canvas.height = Math.max(2, Math.round(canvas.clientHeight * quality));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      drawnAt = -1;
    },
    stop: () => {
      live = false;
      cancelAnimationFrame(frame);
      watch.disconnect();
    },
  };

  const draw = (now: number) => {
    if (!live) return;
    frame = visible ? requestAnimationFrame(draw) : 0;
    const gap = now - last;
    const moving = Math.abs(scene.at - drawnAt) > 0.0005;
    // Standing still, water and clouds need only about 24 pictures a second.
    if (!moving && gap < 40) return;
    last = now;
    if (moving && gap < 200) {
      slow += gap;
      count += 1;
      if (count === 24) {
        const average = slow / count;
        slow = 0;
        count = 0;
        if (average > 26 && quality > 0.5) {
          quality *= 0.78;
          scene.resize();
        } else if (average > 48) {
          scene.stop();
          onSlow();
          return;
        }
      }
    }
    eased[0] += (scene.pointer[0] - eased[0]) * 0.06;
    eased[1] += (scene.pointer[1] - eased[1]) * 0.06;
    drawnAt = scene.at;
    gl.uniform1f(time, (now / 1000) % 3600);
    gl.uniform1f(place, scene.at);
    gl.uniform1f(rtl, document.documentElement.dir === "rtl" ? 1 : 0);
    gl.uniform2f(point, eased[0], eased[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const watch = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && live && !frame) frame = requestAnimationFrame(draw);
  });
  watch.observe(canvas);
  scene.resize();
  frame = requestAnimationFrame(draw);
  return scene;
}
