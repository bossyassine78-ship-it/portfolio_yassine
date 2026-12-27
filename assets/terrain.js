// Browser illustration of the procedural map in TerraMesh/src/map/terrain.c.
(() => {
  'use strict';
  const {sin, cos, exp, PI} = Math;
  const hill = (x, y, r) => exp(-(x*x + y*y)/(r*r));
  function sample(x, y) {
    const peaks = 80 * hill(x+.22,y+.18,.39) + 58 * hill(x-.40,y+.32,.27)
      + 38 * hill(x+.49,y-.46,.23) + 28 * hill(x-.41,y-.36,.32);
    const ridge = sin(12*x+5*y)*cos(9*y-3*x) + .36*sin(24*y+7*x)*cos(27*x);
    return Math.round(peaks*(1+.23*ridge)*10);
  }
  const size = 65;
  const heights = Array.from({length:size*size},(_,i) =>
    sample((i%size-32)/32, (Math.floor(i/size)-32)/32));
  const peak = Math.max(...heights);
  function setup(canvas) {
    const scale = Math.min(2,window.devicePixelRatio || 1);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w*scale);
    canvas.height = Math.round(h*scale);
    const c = canvas.getContext('2d');
    c.scale(scale,scale);
    return {c,w,h};
  }
  // Each contour crosses the edges whose elevations straddle its level.
  const paths = [];
  for (let level=12;level<peak;level+=19) {
    const line = new Path2D();
    for (let y=0;y<size-1;y++) for (let x=0;x<size-1;x++) {
      const i=y*size+x;
      const corners=[[x,y,heights[i]],[x+1,y,heights[i+1]],
        [x+1,y+1,heights[i+size+1]],[x,y+1,heights[i+size]]];
      let start = true;
      for (let edge=0;edge<4;edge++) {
        const a=corners[edge], b=corners[(edge+1)%4];
        if ((a[2]<level)===(b[2]<level)) continue;
        const t=(level-a[2])/(b[2]-a[2]);
        const px=a[0]+t*(b[0]-a[0]), py=a[1]+t*(b[1]-a[1]);
        if(start) line.moveTo(px,py);
        else line.lineTo(px,py);
        start=!start;
      }
    }
    paths.push({level,line});
  }
  function contours(){
    const {c,w,h}=setup(document.getElementById('contours'));
    const mobile=window.innerWidth<=700;
    const step=Math.max(w/48,h/46);
    c.save();
    c.translate(w*(mobile ? .55 : .61),h*(mobile ? .83 : .46));
    c.rotate(-.27);
    c.scale(step,step*.93);
    c.translate(-24,-26);
    paths.forEach(({level,line},index)=>{
      const t=Math.max(0,Math.min(1,(level-270)/490));
      c.strokeStyle='rgba('+[76+166*t,162+39*t,171-27*t,index%5===0 ? .95 : .65].join(',')+')';
      c.lineWidth=(index%5===0?1.65:1)/step;
      c.stroke(line);
    });
    c.restore();
    if(!mobile){
      const mask=c.createLinearGradient(0,0,w*.59,0);
      mask.addColorStop(0,'#0c171f');
      mask.addColorStop(.3,'rgba(12,23,31,.94)');
      mask.addColorStop(1,'rgba(12,23,31,0)');
      c.fillStyle=mask;
      c.fillRect(0,0,w,h);
    }
  }
  const mesh=document.getElementById('terrain');
  const slider=document.getElementById('rotation');
  const angle=document.getElementById('angle');
  const palette=['#235477','#2c88a6','#37b8b5','#60cfb9','#a5d9a0','#e4c480','#f8ad61','#ffe3b5','#fff6dd'];
  function redraw(){
    const {c,w,h}=setup(mesh);
    const theta=Number(slider.value)*PI/180;
    const dx=cos(theta),dy=sin(theta);
    const lines=palette.map(()=>new Path2D());
    const points=heights.map((value,i)=>{
      const x=i%size-32, y=Math.floor(i/size)-32;
      return [dx*x-dy*y,(dy*x+dx*y)/Math.sqrt(3)-value/peak*23];
    });
    function connect(i,j){
      const band=Math.round((heights[i]+heights[j])/(2*peak)*(palette.length-1));
      lines[band].moveTo(...points[i]);
      lines[band].lineTo(...points[j]);
    }
    points.forEach((point,i)=>{
      if(i%size) connect(i,i-1);
      if(i>=size) connect(i,i-size);
    });
    const scale=w/103;
    c.translate(w/2,h*.54);
    c.scale(scale,scale);
    c.lineWidth=.8/scale;
    lines.forEach((line,i)=>{c.strokeStyle=palette[i];c.stroke(line);});
    angle.textContent=slider.value+'°';
    slider.setAttribute('aria-valuetext',slider.value+' degrees');
  }
  // Keep a fixed CSS aspect ratio when the high-DPI backing buffer changes.
  mesh.hidden=false;
  redraw();
  document.getElementById('terrain-static').hidden=true;
  document.querySelector('.feature figcaption').hidden=false;
  contours();
  slider.addEventListener('input',redraw);
  let pending;
  window.addEventListener('resize',()=>{
    cancelAnimationFrame(pending);
    pending=requestAnimationFrame(()=>{contours();redraw();});
  });
})();
