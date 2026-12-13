(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ConveyorLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function capacity(areaRaw,speedRaw,densityRaw){
  const A=positive(areaRaw,'مساحة مقطع الحمل (m²)'),v=positive(speedRaw,'سرعة السير (m/s)'),rho=positive(densityRaw,'الكثافة الظاهرية (t/m³)');
  const tonnes=A*v*rho*3600;
  return {tonnes,perHour:tonnes,massPerMetre:A*rho,volumePerHour:A*v*3600};
}
function liftPower(capacityRaw,heightRaw){
  const Q=positive(capacityRaw,'القدرة المطلوبة (t/h)'),H=positive(heightRaw,'ارتفاع الرفع (m)');
  const watts=Q*1000*9.81*H/3600;
  return {kilowatts:watts/1000,watts,tonnes:Q,height:H,force:Q*1000*9.81/3600};
}
function speedFor(capacityRaw,areaRaw,densityRaw){
  const Q=positive(capacityRaw,'القدرة المطلوبة (t/h)'),A=positive(areaRaw,'مساحة مقطع الحمل (m²)'),rho=positive(densityRaw,'الكثافة الظاهرية (t/m³)');
  const v=Q/(3600*A*rho);
  return {speed:v,metresPerMinute:v*60,loadPerMetre:A*rho};
}
return {capacity,liftPower,speedFor,fmt};
}));