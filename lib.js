(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.GibbsLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const K=273.15;
function num(raw,label){const s=String(raw).trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[٫،]/g,'.').replace(/[−–]/g,'-');if(!/^-?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا، مثل -92.3 أو 198.7.');return +s;}
function check(enthalpy,entropy){const h=num(enthalpy,'التغير في الإنثالبي ΔH'),s=num(entropy,'التغير في الإنتروبيا ΔS');if(Math.abs(h)>2000)throw Error('التغير في الإنثالبي يجب أن يقع بين −2000 و2000 kJ/mol.');if(Math.abs(s)>5000)throw Error('التغير في الإنتروبيا يجب أن يقع بين −5000 و5000 J/K·mol.');return {h,s};}
function freeEnergy(enthalpy,entropy,temperature){const {h,s}=check(enthalpy,entropy),t=num(temperature,'درجة الحرارة');if(t<-K)throw Error('درجة الحرارة لا يمكن أن تقل عن −273.15 °C.');if(t>3000)throw Error('هذه الأداة حتى 3000 °C.');const kelvin=t+K,g=h-kelvin*s/1000;return {enthalpy:h,entropy:s,celsius:t,kelvin,deltaG:g,feasible:g<0};}
function threshold(enthalpy,entropy){const {h,s}=check(enthalpy,entropy);if(s===0)throw Error('إذا كانت ΔS صفرًا فلا توجد درجة حرارة تجعل التفاعل ممكنًا.');const kelvin=h*1000/s;if(kelvin<0)throw Error('لا توجد درجة حرارة موجبة تصلح عتبة لهذه الإشارتين.');const mode=h<0?'below':'above';return {enthalpy:h,entropy:s,kelvin,celsius:kelvin-K,mode};}
return {freeEnergy,threshold};
}));
