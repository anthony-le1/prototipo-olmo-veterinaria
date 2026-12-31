var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
var SV=[
 {n:'Consulta general',c:'Revisión completa y diagnóstico',p:25,m:30,i:'consulta',o:'50% 30%',q:['Examen físico de cabeza a cola','Explicación y opciones con su precio','Control sin costo dentro de los 7 días']},
 {n:'Vacunas y prevención',c:'Refuerzos y desparasitación',p:20,m:15,i:'revision',o:'62% 40%',q:['Revisión previa a la vacuna','Registro en la ficha','Aviso del siguiente refuerzo']},
 {n:'Medicina felina',c:'Consulta en sala solo para gatos',p:28,m:40,i:'gata',o:'50% 50%',q:['Sala sin perros','Tiempo extra para que se adapte','Consejos para el transporte']},
 {n:'Baño y estética',c:'Corte, uñas y cuidado de la piel',p:28,m:90,i:'caniche',o:'50% 40%',q:['Baño, secado y cepillado','Corte según la raza','Revisión de piel y oídos']}];
var HO=['09:00','10:00','11:00','12:00','15:00','16:00','17:00','18:00'],DI=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],DL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],ME=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
var hoy=new Date(),DS=[];for(var k=0;DS.length<5;k++){var x=new Date(hoy);x.setDate(x.getDate()+k);if(x.getDay())DS.push(x)}
var OC=[{'09:00':1,'10:00':1,'11:00':1,'15:00':1,'17:00':1},{'09:00':1,'16:00':1},{'11:00':1,'12:00':1},{'10:00':1},{'18:00':1}];
var ET=['Por llegar','En consulta','Listo para salir','Entregado'],AC=['Registrar llegada','Terminar consulta','Entregar'];
var S={v:'inicio',s:0,d:1,h:'10:00',n:'',t:'',r:false,ok:null,sel:0,A:[
 {h:'09:00',n:'Mora',d:'Gata, 2 años',s:2,e:3},{h:'10:00',n:'Bruno',d:'Labradoodle, 4 años',s:1,e:2},{h:'11:00',n:'Simón',d:'Chihuahua, 6 años',s:0,e:1},{h:'15:00',n:'Lola',d:'Caniche, 3 años',s:3,e:0},{h:'17:00',n:'Toto',d:'Salchicha, 8 años',s:0,e:0}]};
function dur(m){return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')}
function pre(s){return (s===3?'desde ':'')+'$'+SV[s].p}
function dia(i){var d=DS[i];return (d.toDateString()===hoy.toDateString()?'Hoy':DI[d.getDay()])}
function diaL(i){var d=DS[i];return DL[d.getDay()]+' '+d.getDate()+' de '+ME[d.getMonth()]}
function pasada(i,h){return DS[i].toDateString()===hoy.toDateString()&&+h.slice(0,2)<=new Date().getHours()}
function lib(i){return HO.filter(function(h){return !OC[i][h]&&!pasada(i,h)})}
function prox(){for(var i=0;i<DS.length;i++){var l=lib(i);if(l.length)return [i,l[0]]}return null}
function decir(t){$('#av').textContent=t}
function inicio(){var p=prox();$('#tu').innerHTML=p?'<p>Próxima hora libre</p><b>'+dia(p[0])+(dia(p[0])==='Hoy'?'':' '+DS[p[0]].getDate())+', '+p[1]+'</b><button class="lk" type="button" id="tom">Tomar esta hora</button>':'<p>Sin horas libres esta semana</p>';
 if(p)$('#tom').onclick=function(){S.d=p[0];S.h=p[1];S.ok=null;ir('reservar')};
 $('#gr').innerHTML=SV.map(function(s,i){return '<button class="tj" type="button" data-s="'+i+'"><span class="f"><img src="img/'+s.i+'.webp" alt="" style="object-position:'+s.o+'"></span><span><b>'+s.n+'</b><small>'+pre(i)+'</small></span></button>'}).join('')}
function serv(){$('#li').innerHTML=SV.map(function(s,i){return '<button type="button" data-l="'+i+'" aria-pressed="'+(i===S.sel)+'"><b>'+s.n+'</b><i>'+pre(i)+'</i><small>'+s.c+'. '+dur(s.m)+'</small></button>'}).join('');
 var s=SV[S.sel];$('#de').innerHTML='<div class="f"><img src="img/'+s.i+'.webp" alt="" style="object-position:'+s.o+'"></div><h2>'+s.n+'</h2><ul>'+s.q.map(function(q){return '<li>'+q+'</li>'}).join('')+'</ul><button class="btn" type="button" id="pide">Reservar '+s.n.toLowerCase()+'</button>';
 $('#pide').onclick=function(){S.s=S.sel;S.ok=null;ir('reservar')}}
function rad(g,L){return '<div class="ch">'+L.map(function(o){return '<label><input type="radio" name="'+g+'" value="'+o.v+'"'+(o.c?' checked':'')+(o.x?' disabled':'')+'><span>'+o.t+'</span></label>'}).join('')+'</div>'}
function resv(){var R=$('#rv');
 if(S.ok){var o=S.ok;R.innerHTML='<div class="hk"><svg viewBox="0 0 220 70" aria-hidden="true"><path pathLength="1" d="M2 38h62l9-14 11 34 15-52 13 46 8-14h98"/></svg><h1 tabindex="-1" id="lst">'+esc(o.n)+' tiene cita</h1><p>'+SV[o.s].n+', '+diaL(o.d)+' a las '+o.h+'. En la versión real te llegaría la confirmación por WhatsApp.</p><div><button class="btn" type="button" data-v="equipo">Verla como el equipo</button><button class="btn li" type="button" id="otra">Reservar otra</button></div></div>';$('#otra').onclick=function(){S.ok=null;S.n='';resv()};return}
 if(lib(S.d).indexOf(S.h)<0)S.h=lib(S.d)[0]||'';
 var s=SV[S.s];
 R.innerHTML='<h1 style="font-size:clamp(2.25rem,4vw,3.5rem);margin-bottom:30px">Reservar una cita</h1><form class="rs" id="fo" novalidate><div class="ca"><fieldset><legend>Servicio</legend>'+rad('s',SV.map(function(v,i){return {v:i,c:i===S.s,t:v.n+'<small>'+pre(i)+'</small>'}}))+'</fieldset><fieldset><legend>Día</legend>'+rad('d',DS.map(function(d,i){return {v:i,c:i===S.d,x:!lib(i).length,t:dia(i)+'<small>'+d.getDate()+' '+ME[d.getMonth()]+'</small>'}}))+'</fieldset><fieldset><legend>Hora</legend>'+rad('h',HO.map(function(h){return {v:h,c:h===S.h,x:lib(S.d).indexOf(h)<0,t:h}}))+'</fieldset><fieldset style="margin:0"><legend>Tus datos</legend><div class="cp"><label for="nm">Nombre de tu mascota<input id="nm" maxlength="24" autocomplete="off" value="'+esc(S.n)+'"></label><label for="ce">Tu celular<input id="ce" type="tel" inputmode="tel" maxlength="13" autocomplete="tel" placeholder="09…" value="'+esc(S.t)+'"></label></div><p style="margin-top:12px;color:var(--su);font-size:.9375rem">Usamos tu celular solo para avisos de esta cita.</p><label class="av" for="cr"><input id="cr" type="checkbox"'+(S.r?' checked':'')+'><span>También quiero recordatorios de vacunas (opcional)</span></label></fieldset></div>'+
 '<aside class="re"><h2>Tu cita</h2><dl><div><dt>Servicio</dt><dd>'+s.n+'</dd></div><div><dt>Cuándo</dt><dd>'+diaL(S.d)+', '+S.h+'</dd></div><div><dt>Duración</dt><dd>'+dur(s.m)+'</dd></div><div class="to"><dt>Valor</dt><dd>'+pre(S.s)+'</dd></div></dl><p class="er" id="er" role="alert"></p><button class="btn or" type="submit">Confirmar cita</button></aside></form>';
 var f=$('#fo');
 f.addEventListener('change',function(e){var t=e.target;if(t.type!=='radio')return;if(t.name==='h')S.h=t.value;else S[t.name]=+t.value;var g=t.name,v=t.value;resv();var q=$('input[name="'+g+'"][value="'+v+'"]');q&&q.focus({preventScroll:true})});
 $('#nm').oninput=function(){S.n=this.value;$('#er').textContent=''};$('#ce').oninput=function(){S.t=this.value;$('#er').textContent=''};$('#cr').onchange=function(){S.r=this.checked};
 f.addEventListener('submit',function(e){e.preventDefault();var er=$('#er');if(!S.n.trim()){er.textContent='Escribe el nombre de tu mascota.';$('#nm').focus();return}if(!/^(\+?593|0)9\d{8}$/.test(S.t.replace(/[\s-]/g,''))){er.textContent='Revisa el celular: son 10 dígitos y empieza en 09.';$('#ce').focus();return}
  alta({n:S.n.trim(),s:S.s,d:S.d,h:S.h});S.t='';S.r=false;resv();scrollTo(0,0);$('#lst').focus({preventScroll:true});decir('Cita confirmada')})}
function alta(o){OC[o.d][o.h]=1;S.ok=o;S.A.push({h:o.h,n:o.n,d:o.det||'Reserva web',s:o.s,e:0,nw:1,dd:o.d});S.A.sort(function(a,b){return (a.dd||0)-(b.dd||0)||(a.h<b.h?-1:1)});inicio();equipo()}
function equipo(){var H=S.A.filter(function(a){return !a.dd}),c=function(e){return H.filter(function(a){return a.e===e}).length};
 $('#nu').innerHTML='<p><b>'+H.length+'</b>citas hoy</p><p><b>'+c(1)+'</b>en consulta</p><p><b>'+c(2)+'</b>por entregar</p>';
 $('#ag').innerHTML=S.A.map(function(a,i){return '<div class="fl'+(a.nw?' nw':'')+'"><time>'+a.h+'</time><div><b>'+esc(a.n)+'</b><small>'+a.d+'</small></div><div class="sr">'+SV[a.s].n+(a.dd?'<br><small>'+diaL(a.dd)+'</small>':'')+'</div><span class="es e'+a.e+'">'+ET[a.e]+'</span>'+(a.dd?'<small class="fn">Otro día</small>':a.e<3?'<button type="button" data-a="'+i+'">'+AC[a.e]+'</button>':'<small class="fn">Visita cerrada</small>')+'</div>'}).join('')}
$('#ag').onclick=function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=S.A[b.dataset.a];a.e++;a.nw=0;decir(a.n+': '+ET[a.e]);var i=b.dataset.a;equipo();var q=$('[data-a="'+i+'"]');q&&q.focus({preventScroll:true})};
$('#va').innerHTML=[['Rabia','12 mar 2026'],['Tos de las perreras','20 ago 2026'],['Séxtuple','Toca en enero',1]].map(function(v){return '<div'+(v[2]?' class="pr"':'')+'><span>'+v[0]+'</span><span>'+v[1]+'</span></div>'}).join('');
$('#vs').innerHTML=[['Control de peso','4 dic. Peso estable, misma ración.'],['Limpieza de oídos','18 oct. Sin infección.'],['Vacuna','20 ago. Sin reacciones.']].map(function(v){return '<li><b>'+v[0]+'</b><p>'+v[1]+'</p></li>'}).join('');
$('#refu').onclick=function(){S.s=1;S.n='Bruno';S.ok=null;ir('reservar')};
function graf(){var g=$('#gp'),w=g.clientWidth,h=170;if(!w)return;var D=[23.1,23.4,23.9,24.2,24.5,24.6],M=['jul','ago','sep','oct','nov','dic'],a=22.6,b=25,X=function(i){return 26+i*(w-52)/5},Y=function(v){return 124-(v-a)/(b-a)*92};
 g.setAttribute('viewBox','0 0 '+w+' '+h);var p=D.map(function(v,i){return (i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)}).join('');
 g.innerHTML='<path d="'+p+'L'+X(5)+' 134L'+X(0)+' 134Z" fill="#DDE3D2" opacity=".7"/><path class="ln" pathLength="1" d="'+p+'"/>'+D.map(function(v,i){return '<circle cx="'+X(i)+'" cy="'+Y(v)+'" r="4" fill="#8A6420"/><text x="'+X(i)+'" y="'+(Y(v)-12)+'" text-anchor="middle" font-size="14" fill="#1B2A24">'+String(v).replace('.',',')+'</text><text x="'+X(i)+'" y="156" text-anchor="middle" font-size="14" fill="#55615A">'+M[i]+'</text>'}).join('')}
var roG=new ResizeObserver(graf);roG.observe($('#gp'));
function ir(v,q){if(!document.getElementById(v)||!document.getElementById(v).classList.contains('view'))v='inicio';S.v=v;$$('.view').forEach(function(s){s.classList.toggle('on',s.id===v)});$$('.nv button').forEach(function(b){b.dataset.v===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 if(v==='reservar')resv();if(v==='servicios')serv();if(v==='equipo')equipo();if(!q){try{history.replaceState(null,'','#'+v)}catch(e){}scrollTo(0,0)}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-v],[data-s],[data-l],[data-wa]');if(!b)return;if(b.className==='mk'&&S.v==='inicio'&&!inA&&!matchMedia('(prefers-reduced-motion:reduce)').matches){scrollTo(0,0);intro();return}if(b.dataset.v){if(b.dataset.v==='reservar')S.ok=null;ir(b.dataset.v)}else if(b.dataset.s){S.sel=+b.dataset.s;ir('servicios')}else if(b.dataset.l){S.sel=+b.dataset.l;serv();$('[data-l="'+S.sel+'"]').focus({preventScroll:true});if(innerWidth<901)$('#de').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}else WA.abrir(b.dataset.wa,b.textContent)});
addEventListener('hashchange',function(){ir(location.hash.slice(1),1)});
/* parpadeo del golden */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){var pe=$('#pe');var par=function(){if(S.v==='inicio'){pe.classList.add('ci');setTimeout(function(){pe.classList.remove('ci')},135);if(Math.random()<.25)setTimeout(function(){pe.classList.add('ci');setTimeout(function(){pe.classList.remove('ci')},120)},300)}setTimeout(par,2600+Math.random()*3200)};setTimeout(par,2400)}
/* asistente */
function hs(){var p=prox();if(!p)return [['Otro día','otro']];return lib(p[0]).slice(0,4).map(function(h){return [h,'ok','h']}).concat([['Otro día','otro']])}
function cuando(c){var p=prox();if(!p)return 'Esta semana está completa.';c.d=p[0];return SV[c.s].n+', '+pre(c.s)+'. Para '+(dia(p[0])==='Hoy'?'hoy':'el '+diaL(p[0]))+' tengo estas horas:'}
function pide(i){return {do:function(c){c.s=i},t:cuando,o:hs}}
window.WA=agenteWA({marca:'Olmo',asis:'Asistente automático',titulo:'¿En qué te ayudamos?',urg:['emer','Es una emergencia'],
ops:[['consulta','cal','Consulta general','$25'],['vacuna','check','Vacunas','$20'],['felina','user','Medicina felina','$28'],['estado','clock','¿Mi mascota está lista?'],['ubica','pin','Horario y ubicación']],
nodos:{
emer:{t:'Si no respira, convulsiona, sangra mucho o comió algo tóxico, tráela ya: atendemos emergencias las 24 horas.\n\n¿Qué está pasando?',o:[['Comió algo tóxico','toxico'],['Sangra o se golpeó','golpe'],['Le cuesta respirar','aire']]},
toxico:{t:'No la hagas vomitar ni le des leche o remedios. Trae el envase o una foto de lo que comió y ven ahora mismo.',w:'EMERGENCIA: mi mascota comió algo tóxico. Voy en camino.'},
golpe:{t:'Presiona la herida con una tela limpia, sin soltar, y muévela lo menos posible. Ven ahora mismo.',w:'EMERGENCIA: mi mascota sangra o se golpeó. Voy en camino.'},
aire:{t:'Mantenla fresca y tranquila, sin collar ni bozal, y no le des agua ni comida. Ven ahora mismo.',w:'EMERGENCIA: a mi mascota le cuesta respirar. Voy en camino.'},
consulta:pide(0),vacuna:pide(1),felina:pide(2),estetica:pide(3),
ok:{t:function(c){if(OC[c.d][c.h])return 'Esa hora se acaba de ocupar. Volvamos a las opciones.';alta({n:'Reserva por chat',s:c.s,d:c.d,h:c.h,det:'Cliente de WhatsApp'});if(S.v==='reservar')resv();return 'Listo: '+SV[c.s].n+', '+diaL(c.d)+' a las '+c.h+'. ¿Cómo se llama tu mascota? Puedes decírnoslo al llegar.'},w:function(c){return 'Hola Olmo, confirmo '+SV[c.s].n.toLowerCase()+' el '+diaL(c.d)+' a las '+c.h+'.'}},
otro:{t:'Claro. Dinos el día y la hora que prefieres y el equipo te confirma.',w:'Hola Olmo, quiero una cita para otro día.'},
estado:{t:function(){var b=S.A.filter(function(a){return a.n==='Bruno'})[0];return ['Bruno aún no llega a su cita.','Bruno está en consulta. Te aviso al terminar.','Bruno ya terminó y está listo para salir.','Bruno ya fue entregado.'][b.e]}},
ubica:{t:'Estamos en Quito, de lunes a sábado de 09:00 a 19:00. Emergencias, las 24 horas.',w:'Hola Olmo, ¿me comparten la ubicación?'}},
kw:[[/emerg|urgen|sangr|convul|respir|veneno|toxic|atrop/,'emer'],[/lista|listo|estado|termin/,'estado'],[/vacun|refuerzo|rabia/,'vacuna'],[/gat|felin/,'felina'],[/corte|pelu|ban|estetic/,'estetica'],[/consult|enferm|vomit|come|doctor/,'consulta'],[/hora|direc|donde|ubica|abren/,'ubica']]});
function arr(d){d=d||{};if(d.S){S=d.S;OC=d.OC}inicio();serv();equipo();ir(d.S?S.v:(location.hash.slice(1)||'inicio'),1)}
/* Entrada: penumbra, la luz recorre la cara, abre los ojos y el encuadre baja al arco de la portada */
var inA=false;
function intro(){var H=document.documentElement,I=$('#in'),A=$('.ar'),C=$('.in .ic'),P=$('.in .pe'),O=$('.in .o'),Q=$('.in .so'),L=$('.in .lz'),N=$('.in p'),V=$('.in path'),B=$('.in button'),K=$('.in canvas'),x2=K.getContext('2d'),t=0,ant=0,fin=false,W=0,h0=0,m=[];
 inA=true;H.classList.add('intro');H.classList.add('visto');I.style.clipPath='';for(var i=0;i<34;i++)m.push([Math.random(),Math.random(),.6+Math.random()*1.7,Math.random()*6.28,.3+Math.random()*.7]);
 function su(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 function te(e){if(e.key==='Escape')acaba()}addEventListener('keydown',te);I.onclick=acaba;
 function acaba(){if(fin)return;fin=true;inA=false;H.classList.remove('intro');H.classList.remove('llega');removeEventListener('keydown',te)}
 var img=$('.in .b');function paso(n){if(fin)return;if(S.v!=='inicio')return acaba();if(!img.complete&&t<.02){if(!ant)ant=n;if(n-ant>2500)return acaba();return requestAnimationFrame(paso)}
  t+=t?Math.min(.05,(n-ant)/1000):.001;ant=n;if(t>=4.1)return acaba();
  var vw=I.clientWidth,vh=I.clientHeight,b=A.getBoundingClientRect();if(!b.width)return acaba();if(W!==vw||h0!==vh){W=vw;h0=vh;K.width=vw;K.height=vh}
  var pw=Math.max(b.width,1.205*b.height),ph=pw*1160/1398,cx=b.width-pw*.345,cy=b.height-ph*.64,e=Math.max(0,Math.min(1,(t-2.35)/1.7));e=e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;
  var z0=1.03*Math.max(.44*vw/(pw*.345),.56*vw/cx,.44*vh/cy,.56*vh/(ph*.64))*(1.07-.07*su(t/2.5)),q=z0*Math.pow(1/z0,e),g=Math.abs(z0-1)<.01?e:(z0-q)/(z0-1),X=(vw*.56-cx*z0),Y=(vh*.44-cy*z0),x=X+(b.left-X)*g,y=Y+(b.top-Y)*g;
  C.style.width=b.width+'px';C.style.height=b.height+'px';C.style.transform='translate('+x+'px,'+y+'px) scale('+q+')';
  if(e>0){var rd=(parseFloat(getComputedStyle(A).borderTopLeftRadius)||0)*su(e*1.3);I.style.clipPath='inset('+Math.max(0,y)+'px '+Math.max(0,vw-x-b.width*q)+'px '+Math.max(0,vh-y-b.height*q)+'px '+Math.max(0,x)+'px round '+rd+'px 0 0 0)';if(e>.45)H.classList.add('llega')}
  O.style.opacity=1-su((t-1.62)/.2);
  /* la luz entra por la izquierda y se abre */
  var l=su((t-.15)/1.75),ab=su((t-1.45)/1.1),lx=26+l*34,rr=17+l*23+ab*120;Q.style.background='radial-gradient(ellipse '+rr*1.05+'vmax '+rr+'vmax at '+lx+'% '+(30+l*12)+'%,rgba(5,15,11,'+(.96*(1-su((t-.1)/1.3)))+'),rgba(5,15,11,.93) 72%,#050F0B)';Q.style.opacity=1-su((t-1.7)/.95);
  L.style.transform='translateX('+(-55+l*62)+'%)';L.style.opacity=(1-su((t-2.3)/1.1))*su(t/.5);
  x2.clearRect(0,0,vw,vh);var mo=su((t-.3)/.8)*(1-su((t-2.3)/.9));if(mo>.01)m.forEach(function(p){var px=(p[0]+t*.018*p[4])%1*vw,py=((p[1]-t*.03*p[4]+1)%1)*vh,d=Math.exp(-Math.pow((px/vw*100-lx)/26,2));x2.globalAlpha=mo*d*(.35+.45*Math.sin(p[3]+t*3)*Math.sin(p[3]+t*3));x2.fillStyle='#FFE2A8';x2.beginPath();x2.arc(px,py,p[2],0,6.3);x2.fill()});
  N.style.opacity=su((t-.65)/.6)*(1-su((t-2.15)/.45));V.parentNode.style.strokeDashoffset=140*(1-su((t-.65)/1.1));B.style.opacity=1-su(e*4);B.style.visibility=e>.3?'hidden':'';
  requestAnimationFrame(paso)}
 requestAnimationFrame(paso)}
var hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(function(){var c=JSON.parse(JSON.stringify(S));c.t='';return {S:c,OC:OC}});
if(hot&&hot.ready)hot.ready(arr);else arr(hot&&hot.data);
if(document.documentElement.classList.contains('intro')){if(S.v==='inicio')intro();else document.documentElement.classList.remove('intro')}
