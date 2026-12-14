// Schematic geometry based on the front and rear views in hardware/05 and 06.
// Dimensions and angular steps are illustrative.
export function createHeadRenderer(canvas) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: false })
  if (!gl) return null
  const program = gl.createProgram()
  function shader(type, source) {
    const sh = gl.createShader(type)
    gl.shaderSource(sh,source)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh))
    gl.attachShader(program,sh)
  }
  shader(gl.VERTEX_SHADER,`
    attribute vec3 pos, normal, color;
    attribute float part;
    uniform float yaw, pan, tilt, aspect;
    varying vec3 light;
    mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
      vec3 v=pos, n=normal;
      if(part>1.5){
        v.yz=rot(-tilt)*(v.yz-vec2(80.,0.))+vec2(80.,0.);
        n.yz=rot(-tilt)*n.yz;
      }
      float angle=yaw+(part>.5 ? pan : 0.);
      v.zx=rot(angle)*v.zx;
      n.zx=rot(angle)*n.zx;
      v.yz=rot(.22)*v.yz;
      n.yz=rot(.22)*n.yz;
      gl_Position=vec4((v.x+24.)/(191.*aspect),v.y/191.,-v.z/500.,1.);
      vec3 key=normalize(vec3(-.6,.9,.55));
      float diffuse=max(dot(n,key),0.);
      float rim=pow(max(0.,dot(n,normalize(vec3(.8,.3,-.4)))),2.);
      float shine=pow(max(0.,dot(n,normalize(key+vec3(0.,0.,1.)))),28.);
      light=color*(.66+.60*diffuse)+vec3(.11,.18,.22)*rim+shine*.25;
    }`)
  shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    varying vec3 light;
    void main(){gl_FragColor=vec4(light,1.);}
  `)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const data = []
  const iron=[.23,.29,.33], black=[.16,.205,.245], silver=[.68,.76,.79], lime=[.78,.93,.49], white=[.86,.89,.87], glass=[.10,.36,.43]
  let part=0
  function vertex(p,n,c){ data.push(...p,...n,...c,part) }
  function box(x,y,z,w,h,d,c){
    for(let i=0;i<3;i++) for(const sign of [-1,1]){
      const normal=[0,0,0];normal[i]=sign
      for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
        const offset=[0,0,0];offset[i]=sign;offset[(i+1)%3]=a;offset[(i+2)%3]=b
        vertex([x+w*offset[0]/2,y+h*offset[1]/2,z+d*offset[2]/2],normal,c)
      }
    }
  }
  function round(axis,x,y,z,r,len,c){
    const i='xyz'.indexOf(axis)
    function vec(a,b,k){const v=[0,0,0];v[i]=k;v[(i+1)%3]=a;v[(i+2)%3]=b;return v}
    function ring(t,end,face=0){
      const a=Math.cos(t),b=Math.sin(t)
      const off=vec(r*a,r*b,len*end/2)
      vertex([x+off[0],y+off[1],z+off[2]],face?vec(0,0,end):vec(a,b,0),c)
    }
    for(let j=0;j<48;j++){
      const a=j*Math.PI/24,b=(j+1)*Math.PI/24
      ring(a,-1);ring(b,-1);ring(b,1);ring(a,-1);ring(b,1);ring(a,1)
      for(const end of [-1,1]){
        const v=vec(0,0,len*end/2)
        vertex([x+v[0],y+v[1],z+v[2]],vec(0,0,end),c)
        ring(a,end,1);ring(b,end,1)
      }
    }
  }
  // Stativanschluss bleibt fest. Die beiden hellen Ringe markieren die Achsen.
  round('y',0,-143,0,30,17,black)
  round('y',0,-128,0,36,13,iron)
  round('y',0,-117,0,40,9,silver)
  round('y',0,-109,0,39,7,lime)
  part=1
  round('y',0,-100,0,39,12,black)
  round('y',0,-91,0,32,8,iron)
  box(0,-86,0,82,8,62,silver)
  for(const z of [-20,20]){
    round('x',-16,-76,z,6,226,silver)
    round('y',-119,6,z,6,194,silver)
  }
  box(-117,-72,0,43,32,62,black)
  box(-119,-45,0,27,42,59,iron)
  box(-119,106,0,25,14,58,black)
  box(89,-76,0,22,22,57,black)
  round('y',89,-63,0,8,6,lime)
  box(21,-66,0,70,7,51,iron)
  box(33,-50,0,45,29,39,black)
  box(-6,-56,0,24,16,30,silver)
  box(-151,-94,0,43,113,67,iron)
  box(-151,-94,34,41,108,3,black)
  for(let i=0;i<5;i++) box(-151,-62-5*i,36,24,1.6,2,silver)
  round('z',-150,-128,37,3,3,lime)
  box(-120,49,0,13,99,44,iron)
  box(-141,33,0,31,53,36,black)
  round('x',-105,80,0,27,17,iron)
  round('x',-93,80,0,25,8,silver)
  round('x',-87,80,0,23,5,lime)
  part=2
  round('x',-80,80,0,19,10,black)
  box(-71,80,-24,11,45,120,silver)
  box(-65,80,-24,7,26,119,black)
  box(-59,80,-31,10,53,38,lime)
  box(-20,80,-34,73,112,42,iron)
  box(-18,80,-56,63,87,6,black)
  box(-19,80,-60,54,71,3,glass)
  box(-21,127,-17,72,25,51,black)
  box(23,80,-34,21,45,50,black)
  round('x',20,123,-30,10,9,silver)
  round('x',24,123,-30,7,4,black)
  for(const [z,r,len,c] of [[-9,33,10,black],[-2,32,5,silver],[5,31,10,iron],
      [20,32,21,black],[37,32,13,iron],[47,34,7,black],[62,34,24,iron],[77,35,6,lime],
      [91,37,23,black],[103,37,3,silver],[105,34,2,black],[107,28,2,glass],
      [109,22,2,black],[110,15,2,[.12,.24,.31]]]) round('z',-19,80,z,r,len,c)
  for(const z of [14,18,22,26,54,59,64,69]) round('z',-19,80,z,z<40?32.8:34.8,1.5,iron)
  round('z',-28,90,112,4,1,white)
  round('z',-20,95,112,2,1,silver)

  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW)
  for(const [key,offset] of [['pos',0],['normal',3],['color',6],['part',9]]){
    const loc=gl.getAttribLocation(program,key)
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc,key==='part'?1:3,gl.FLOAT,false,40,offset*4)
  }
  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(.074,.123,.145,1)
  const uniforms=Object.fromEntries(['pan','tilt','aspect','yaw'].map(k=>[k,gl.getUniformLocation(program,k)]))
  const count = data.length / 10
  data.length = 0
  return function render(pan, tilt, yaw) {
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniform1f(uniforms.pan, pan)
    gl.uniform1f(uniforms.tilt, tilt)
    gl.uniform1f(uniforms.yaw, yaw)
    gl.uniform1f(uniforms.aspect, canvas.width / canvas.height)
    gl.drawArrays(gl.TRIANGLES, 0, count)
  }
}
