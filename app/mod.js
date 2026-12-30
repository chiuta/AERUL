'use strict';
let turn=0;
const BANDS=[[20,3,'#50b5a0'],[40,4,'#50ccaa'],[60,5,'#f0e641'],[80,6,'#ff5050'],[100,7,'#960032'],[1/0,8,'#7d2181']];
const band=v=>BANDS.find(b=>v<=b[0]);
const APP={name:'AERUL',mount(main){
 const status=el('p',{role:'status',textContent:c(7)}),peak=el('p'),list=el('div');
 redraw=async(la,lo)=>{const my=++turn;status.textContent='…';peak.textContent='';list.replaceChildren();layer?.clearLayers();status.style.borderColor='';
  try{const j=await getJSON(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${la.toFixed(3)}&longitude=${lo.toFixed(3)}&current=european_aqi,pm2_5,pm10,nitrogen_dioxide,ozone&hourly=european_aqi&forecast_hours=24&timezone=auto`);if(my!==turn)return;
   const now=j.current.european_aqi,next=j.hourly.european_aqi.filter(v=>v!=null);
   if(now==null){status.textContent=c(6);return}
   status.textContent=t(1,{v:num(now),l:t(band(now)[1])});status.style.borderColor=band(now)[2];
   if(next.length){const m=Math.max(...next);peak.textContent=t(2,{v:num(m),l:t(band(m)[1])})}
   list.replaceChildren(...[['PM2.5',j.current.pm2_5],['PM10',j.current.pm10],[t(10),j.current.nitrogen_dioxide],[t(11),j.current.ozone]].map(([n,v])=>el('article',{},el('b',{textContent:n}),el('p',{textContent:`${num(v)} µg/m³`}))));
   dot(la,lo,band(now)[2],`AQI ${now}`);fit([[la,lo]]);
  }catch{if(my===turn)status.textContent='Open-Meteo ✖'}};
 status.className='big';
 main.append(places(status,(a,b)=>redraw(a,b)),el('p',{className:'small',textContent:c(4)}),status,peak,list,el('p',{className:'alert',textContent:t(9)}),
  el('p',{className:'small',textContent:`${c(3)}: Open-Meteo · CAMS ENSEMBLE (CC BY 4.0).`}));
}};
start();
