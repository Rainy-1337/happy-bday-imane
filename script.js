/* ========= EDIT THIS PART ========= */
var NAME = "Imane";
var FROM = "Your Name";
var KICKER = "A little surprise for someone special";
var STATS = [[365,"days of you being awesome"],[1000,"laughs we've shared"],[1,"best friend in the world"]];
/* Photos go in the same folder as this file. Empty or missing src shows a placeholder. */
var MEMORIES = [
 {src:"photo1.jpg",title:"To my favorite person",text:"Thank you for every laugh, every late talk and every bad joke you pretended to like. Today the world celebrates you."},
 {src:"photo2.jpg",title:"Remember this day?",text:"Some days stay with you forever. This is one of mine, because you were in it."},
 {src:"photo3.jpg",title:"My wish for you",text:"May this year bring you big dreams, bigger wins and the kind of joy that makes you laugh until it hurts."}];
var GALLERY = [{src:"photo4.jpg",cap:"Best day"},{src:"photo5.jpg",cap:"Pure chaos"},{src:"photo6.jpg",cap:"My favorite"},{src:"photo7.jpg",cap:"Never forget"},{src:"photo8.jpg",cap:"Us"}];
var REASONS = ["You make everyone around you feel like they matter","Your laugh fixes the worst days","You're brave, even when you don't feel it","You show up, every single time"];
var QUOTE = "Today the whole world is a little brighter, because you were born.";
var WISHES = ["May every dream you have this year come true","I wish you endless laughter and zero stress","May you always be surrounded by people who adore you","I wish you adventures that make great stories","May this year be your best one yet","You deserve all the cake in the world"];
var END_TITLE = "Make a wish!";
var END_TEXT = "You deserve all the happiness in the world. I'm so lucky to have you as a friend. Love you!";
/* =================================== */

var colors=["#ff5d8f","#ffb38a","#ffd166","#7be0c3","#c4b5fd"], $=function(i){return document.getElementById(i)};
document.title="Happy Birthday "+NAME+"!"; $("endTitle").textContent=END_TITLE; $("endText").textContent=END_TEXT; $("sign").textContent="With love, "+FROM;
/* typewriter kicker */
var ki=0,kick=function(){var iv=setInterval(function(){$("kicker").textContent=KICKER.slice(0,++ki);if(ki>=KICKER.length)clearInterval(iv)},45)};$("preName").textContent="For "+NAME;
/* title */
var t=$("title"),n=0;
function line(s){s.split("").forEach(function(ch){var e=document.createElement("span");
 if(ch===" "){e.className="sp"}else{e.className="l";e.textContent=ch;e.style.setProperty("--c",colors[n%5]);e.style.animationDelay=(n*.07+.4)+"s";n++}t.appendChild(e)})}
line("Happy Birthday");t.appendChild(document.createElement("br"));line(NAME+"!");
/* marquee */
var mw=["Happy Birthday","\u2728","Make a wish","\uD83C\uDF82","You are loved","\uD83D\uDC96",NAME,"\uD83C\uDF89"],mh="";
for(var z=0;z<2;z++)mw.concat(mw).forEach(function(w){mh+="<span>"+w+"</span>"});$("mq").innerHTML=mh;
/* helpers */
var emo=["\uD83C\uDF82","\uD83C\uDF81","\uD83D\uDC96","\u2728","\uD83C\uDF89"];
function pic(el,src,i){var g="linear-gradient(135deg,"+colors[i%5]+",#8b5cf6)";
 function ph(){el.style.backgroundImage=g;el.textContent=emo[i%5]}
 if(!src){ph();return}el.style.backgroundImage="url('"+src+"')";var p=new Image();p.onerror=ph;p.src=src}
function mk(tag,cls,html){var e=document.createElement(tag);e.className=cls;if(html)e.innerHTML=html;return e}
/* stats */
STATS.forEach(function(s){var c=mk("div","stat glass rv",'<b data-to="'+s[0]+'">0</b><span>'+s[1]+'</span>');$("stats").appendChild(c)});
/* cards */
MEMORIES.forEach(function(m,i){var c=mk("div","card glass rv"),p=mk("div","photo"),w=mk("div","words");pic(p,m.src,i);
 w.appendChild(mk("h3","")).textContent=m.title;w.appendChild(mk("p","")).textContent=m.text;c.appendChild(p);c.appendChild(w);$("stack").appendChild(c)});
/* polaroids */
GALLERY.forEach(function(g,i){var p=mk("div","pol"),im=mk("div","im");p.style.setProperty("--r",((i%2?1:-1)*(2+i%3))+"deg");pic(im,g.src,i+2);
 p.appendChild(im);p.appendChild(mk("small","")).textContent=g.cap;$("strip").appendChild(p)});
/* reasons */
REASONS.forEach(function(r,i){var d=mk("div","rs glass rv");d.style.transitionDelay=(i*.12)+"s";d.appendChild(mk("i","","\u2665"));d.appendChild(mk("span","")).textContent=r;$("reasons").appendChild(d)});
/* quote words */
$("quote").innerHTML=QUOTE.split(" ").map(function(w){return "<span>"+w+"</span>"}).join(" ");
/* reveal + count */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.classList.add("in");io.unobserve(el);burst(innerWidth/2,innerHeight/2,26,true);
 var b=el.querySelector("[data-to]");if(b){var to=+b.dataset.to,s=0,iv=setInterval(function(){s+=Math.ceil(to/60);if(s>=to){s=to;clearInterval(iv)}b.textContent=s.toLocaleString()+(to>=1000?"+":"")},25)}})},{threshold:.3});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
/* scroll: progress bar + quote words + stars parallax */
var qs=document.querySelectorAll(".quote span");
function onScroll(){var h=document.documentElement.scrollHeight-innerHeight;$("bar").style.width=(scrollY/h*100)+"%";
 var r=$("quote").getBoundingClientRect(),pr=Math.min(Math.max((innerHeight*.85-r.top)/(innerHeight*.6),0),1);
 qs.forEach(function(s,i){s.classList.toggle("on",i/qs.length<pr)});$("stars").style.transform="translateY("+(-scrollY*.08)+"px)"}
addEventListener("scroll",onScroll,{passive:true});onScroll();
/* tilt glass cards */
document.querySelectorAll(".card,.stat,.jar").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 if(c.classList.contains("in"))c.style.transform="perspective(900px) rotateY("+x*8+"deg) rotateX("+(-y*8)+"deg)"});c.addEventListener("pointerleave",function(){if(c.classList.contains("in"))c.style.transform=""})});
/* stars + shooting stars */
for(var k=0;k<90;k++){var s=document.createElement("i");s.style.cssText="left:"+Math.random()*100+"%;top:"+Math.random()*130+"%;animation-delay:"+Math.random()*3+"s;transform-origin:center";$("stars").appendChild(s)}
setInterval(function(){var s=mk("div","shoot");s.style.left=(40+Math.random()*60)+"vw";s.style.top=(Math.random()*40)+"vh";document.body.appendChild(s);s.classList.add("go");setTimeout(function(){s.remove()},1300)},3500);
/* lanterns */
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;function lantern(){if(RM||document.hidden||document.querySelectorAll(".lantern").length>(innerWidth<700?6:12))return;var e=mk("div","lantern","<div></div>"),s=36+Math.random()*34;e.style.left=Math.random()*94+"vw";e.style.setProperty("--s",s+"px");e.style.setProperty("--c",["#ffcf70","#ff9f6b","#ffb3c1"][Math.floor(Math.random()*3)]);
 e.style.setProperty("--dx",(Math.random()*160-80)+"px");e.style.animationDuration=(16+Math.random()*12)+"s";document.body.appendChild(e);setTimeout(function(){e.remove()},29000)}
setInterval(lantern,1800);for(var j=0;j<7;j++)setTimeout(lantern,j*300);
/* fireworks + confetti */
var cv=$("fx"),cx=cv.getContext("2d"),P=[];var DPR=Math.min(devicePixelRatio||1,2);function sz(){DPR=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*DPR;cv.height=innerHeight*DPR;cx.setTransform(DPR,0,0,DPR,0,0)}sz();addEventListener("resize",sz);
function burst(x,y,c,soft){for(var q=0;q<c;q++){var a=Math.random()*6.28,v=(soft?2:3)+Math.random()*(soft?5:8);P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:colors[q%5],life:soft?70:110,max:soft?70:110,g:.06,r:soft?2:2.6,tr:1})}}
function confetti(x,y,c){for(var q=0;q<c;q++){var a=Math.random()*6.28,v=4+Math.random()*10;P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-7,c:colors[q%5],life:170,max:170,g:.25,w:5+Math.random()*6,rot:Math.random()*6,vr:Math.random()*.4-.2})}}
function frame(){if(document.hidden){requestAnimationFrame(frame);return}cx.globalCompositeOperation="destination-out";cx.fillStyle="rgba(0,0,0,.22)";cx.fillRect(0,0,innerWidth,innerHeight);cx.globalCompositeOperation="lighter";
 P=P.filter(function(p){return p.life>0});
 P.forEach(function(p){p.vy+=p.g;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.life--;cx.globalAlpha=Math.max(p.life/p.max,0);cx.fillStyle=p.c;
  if(p.tr){cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()}else{p.rot+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.fillRect(-p.w/2,-p.w/4,p.w,p.w/2);cx.restore()}});
 cx.globalAlpha=1;requestAnimationFrame(frame)}frame();
function show(){for(var i=0;i<5;i++)setTimeout(function(){burst(innerWidth*(.15+Math.random()*.7),innerHeight*(.15+Math.random()*.4),70)},i*350)}
var started=false;function go(){if(started)return;started=true;document.body.classList.add("ready");$("pre").classList.add("off");setTimeout(kick,500);setTimeout(function(){confetti(innerWidth/2,innerHeight*.35,140);show()},1500)}
addEventListener("load",function(){setTimeout(go,1500)});setTimeout(go,4500);
var last=0;addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var n=Date.now();if(n-last>40){last=n;burst(e.clientX,e.clientY,3,true)}});
var gx=0,gy=0,tx=0,ty=0;addEventListener("pointermove",function(e){tx=e.clientX;ty=e.clientY});
(function g(){gx+=(tx-gx)*.09;gy+=(ty-gy)*.09;$("glow").style.transform="translate("+(gx-200)+"px,"+(gy-200)+"px)";requestAnimationFrame(g)})();
/* wish jar */
var wi=0;$("jarBtn").addEventListener("click",function(e){var w=$("wish");w.textContent=WISHES[wi++%WISHES.length];w.classList.remove("pop");void w.offsetWidth;w.classList.add("pop");confetti(e.clientX,e.clientY,60)});
/* candles */
var done=false;$("cake").addEventListener("click",function(e){var ck=$("cake");
 if(!done){done=true;ck.classList.add("out");$("hint").textContent="Happy birthday, "+NAME+"!";var r=ck.getBoundingClientRect();confetti(r.left+r.width/2,r.top,240);show();
  for(var m=0;m<10;m++)setTimeout(lantern,m*150);setInterval(function(){burst(innerWidth*Math.random(),innerHeight*Math.random()*.6,60)},1400)}
 else confetti(e.clientX,e.clientY,80)});
