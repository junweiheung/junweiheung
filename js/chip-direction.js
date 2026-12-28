/* "Where the Semiconductor Industry Is Heading": behaviour only. All the text (value-chain layers, landscape,
   transition cards, chip table, company tabs, AMD portfolio, battlegrounds, scenarios, glossary) is in the HTML,
   so it is searchable, printable and readable without this script. This file adds the tabs, filters, view and
   column switchers, the battleground picker, glossary tooltips and the house page helpers. Plain DOM, no libraries. */
(function(){
"use strict";
var $ = function(s,r){return (r||document).querySelector(s);};
var $$ = function(s,r){return [].slice.call((r||document).querySelectorAll(s));};

/* ---------- Glossary tooltips: text comes from the glossary list at the end of the page ---------- */
var tip = $("#cdTip"), tipOwner = null;
function showTip(btn){
  var g = document.getElementById("g-"+btn.getAttribute("data-term")); if(!g) return;
  tip.innerHTML = "<b>"+g.querySelector("dt").innerHTML+"</b>: "+g.querySelector("dd").innerHTML;
  tip.hidden = false; tipOwner = btn;
  btn.setAttribute("aria-describedby","cdTip");
  var r = btn.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
  var left = Math.min(Math.max(8, r.left + r.width/2 - tw/2), window.innerWidth - tw - 8);
  var top = r.bottom + 8; if(top + th > window.innerHeight - 8) top = r.top - th - 8;
  tip.style.left = left+"px"; tip.style.top = Math.max(8,top)+"px";
}
function hideTip(){ if(tipOwner){tipOwner.removeAttribute("aria-describedby");} tip.hidden = true; tipOwner = null; }
document.addEventListener("mouseover",function(e){var b=e.target.closest&&e.target.closest(".term"); if(b) showTip(b);});
document.addEventListener("mouseout",function(e){var b=e.target.closest&&e.target.closest(".term"); if(b && b===tipOwner && document.activeElement!==b) hideTip();});
document.addEventListener("focusin",function(e){ if(e.target.classList&&e.target.classList.contains("term")) showTip(e.target); });
document.addEventListener("focusout",function(e){ if(e.target===tipOwner) hideTip(); });
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest(".term");
  if(b){ if(tipOwner===b && !tip.hidden){hideTip();} else {showTip(b);} }
  else if(!tip.hidden) hideTip();
});
document.addEventListener("keydown",function(e){ if(e.key==="Escape" && !tip.hidden) hideTip(); });
window.addEventListener("scroll",function(){ if(!tip.hidden) hideTip(); },{passive:true});

/* ---------- Tabs: wire up an ARIA tablist already in the page ---------- */
function makeTabs(tablistEl){
  var vertical = tablistEl.getAttribute("aria-orientation")==="vertical";
  var tabs = $$("[role=tab]", tablistEl);
  var ind = null;
  if(tablistEl.classList.contains("tabbar")){ ind=document.createElement("span"); ind.className="ind"; ind.setAttribute("aria-hidden","true"); tablistEl.appendChild(ind); }
  function placeInd(){ if(!ind) return; var t=tabs.filter(function(x){return x.getAttribute("aria-selected")==="true";})[0]; if(!t) return; ind.style.left=t.offsetLeft+"px"; ind.style.top=(t.offsetTop+t.offsetHeight+2)+"px"; ind.style.width=t.offsetWidth+"px"; }
  if(ind){ window.addEventListener("resize",placeInd); setTimeout(placeInd,0); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(placeInd); }
  function select(i,focus){
    tabs.forEach(function(t,j){
      var on = j===i; t.setAttribute("aria-selected",on?"true":"false"); t.tabIndex = on?0:-1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if(focus) tabs[i].focus();
    placeInd();
  }
  tabs.forEach(function(t,i){
    t.addEventListener("click",function(){select(i,false);});
    t.addEventListener("keydown",function(e){
      var n=tabs.length, k=e.key, j=null;
      var next = vertical?["ArrowDown","ArrowRight"]:["ArrowRight"], prev = vertical?["ArrowUp","ArrowLeft"]:["ArrowLeft"];
      if(next.indexOf(k)>-1) j=(i+1)%n; else if(prev.indexOf(k)>-1) j=(i-1+n)%n;
      else if(k==="Home") j=0; else if(k==="End") j=n-1;
      if(j!==null){e.preventDefault(); select(j,true);}
    });
  });
}
["#vc-tabs","#co-tabs","#sc-tabs"].forEach(function(s){ makeTabs($(s)); });

/* ---------- Segment filters ---------- */
var SEGMENTS = ["Data Center","Client","Edge","Automotive","Industrial"];
function makeFilter(el, onChange){
  var state = {};
  el.innerHTML = '<span class="lbl" aria-hidden="true">Segment</span>';
  var all = document.createElement("button");
  all.type="button"; all.className="cd-btn"; all.textContent="All segments"; all.setAttribute("aria-pressed","true");
  el.appendChild(all);
  var btns = SEGMENTS.map(function(s){
    var b=document.createElement("button"); b.type="button"; b.className="cd-btn"; b.textContent=s; b.setAttribute("aria-pressed","false");
    b.addEventListener("click",function(){ state[s]=!state[s]; sync(); });
    el.appendChild(b); return b;
  });
  all.addEventListener("click",function(){ state={}; sync(); });
  function sync(){
    var a=SEGMENTS.filter(function(s){return state[s];});
    all.setAttribute("aria-pressed", a.length?"false":"true");
    btns.forEach(function(b,i){ b.setAttribute("aria-pressed", state[SEGMENTS[i]]?"true":"false"); });
    onChange(a);
  }
  sync();
}
function matches(el, active){ var segs=el.getAttribute("data-segs").split("|"); return !active.length || segs.some(function(s){return active.indexOf(s)>-1;}); }

/* ---------- Part 1: value chain / competitive landscape ---------- */
var vChain=$("#view-chain"), vLand=$("#view-land");
function setView(land){
  vChain.setAttribute("aria-pressed",land?"false":"true"); vLand.setAttribute("aria-pressed",land?"true":"false");
  $("#vc-chain").hidden = land; $("#vc-land").hidden = !land;
}
vChain.addEventListener("click",function(){setView(false);});
vLand.addEventListener("click",function(){setView(true);});

/* ---------- Part 2: chip types head to head ---------- */
var h2hA=$("#h2h-a"), h2hB=$("#h2h-b"), h2hAll=$("#h2h-all"), h2hGrid=$("#h2h-grid");
var h2hCards=$$("#h2h-grid .h2h-card");
function h2hName(k){ return $("#ct-"+k+"-h").textContent; }
function h2hSync(changed){
  var all = h2hAll.getAttribute("aria-pressed")==="true";
  if(!all && h2hA.value===h2hB.value){
    var other = changed===h2hA ? h2hB : h2hA, opts=other.options;
    for(var i=0;i<opts.length;i++){ if(opts[i].value!==changed.value){ other.value=opts[i].value; break; } }
  }
  h2hGrid.classList.toggle("all", all);
  h2hCards.forEach(function(c){
    var k=c.getAttribute("data-ct");
    c.hidden = !all && k!==h2hA.value && k!==h2hB.value;
    c.style.order = all ? "" : (k===h2hA.value ? 1 : 2);
  });
  h2hA.disabled = h2hB.disabled = $("#h2h-swap").disabled = all;
  $("#h2h-live").textContent = all ? ("Showing all "+h2hCards.length+" chip types.") : ("Comparing "+h2hName(h2hA.value)+" with "+h2hName(h2hB.value)+".");
}
h2hA.addEventListener("change",function(){ h2hSync(h2hA); });
h2hB.addEventListener("change",function(){ h2hSync(h2hB); });
$("#h2h-swap").addEventListener("click",function(){ var t=h2hA.value; h2hA.value=h2hB.value; h2hB.value=t; h2hSync(h2hA); });
h2hAll.addEventListener("click",function(){ h2hAll.setAttribute("aria-pressed", h2hAll.getAttribute("aria-pressed")==="true"?"false":"true"); h2hSync(h2hA); });
h2hSync(h2hA);

/* ---------- Part 5: battleground matrix ---------- */
var bgBtns = $$("#matrix .bg-item"), bgPanels = $$("#bg-details .bg-detail");
function pickBG(i){
  bgBtns.forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-i")===String(i)?"true":"false"); });
  bgPanels.forEach(function(p){ p.hidden = p.id!=="bg-d-"+i; });
}
bgBtns.forEach(function(x){ x.addEventListener("click",function(){ pickBG(x.getAttribute("data-i")); }); });
makeFilter($("#bg-filter"), function(active){
  var n=0, firstVisible=null, curHidden=false;
  bgBtns.forEach(function(x){
    var ok=matches(x,active); x.hidden=!ok;
    if(ok){ n++; if(firstVisible===null) firstVisible=x.getAttribute("data-i"); }
    else if(x.getAttribute("aria-pressed")==="true") curHidden=true;
  });
  if(curHidden && firstVisible!==null) pickBG(firstVisible);
  $("#bg-live").textContent = active.length ? ("Showing "+n+" of "+bgBtns.length+" areas relevant to "+active.join(", ")+".") : ("Showing all "+bgBtns.length+" areas.");
});

/* ---------- Print: open all details ---------- */
var opened=[];
window.addEventListener("beforeprint",function(){ opened=[]; $$("details:not([open])").forEach(function(d){d.open=true;opened.push(d);}); hideTip(); });
window.addEventListener("afterprint",function(){ opened.forEach(function(d){d.open=false;}); opened=[]; });

/* ---------- House page helpers: reveal on scroll, progress bar, contents, copy link ---------- */
var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
var rio = ("IntersectionObserver" in window && !reduced) ? new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in-view"); rio.unobserve(e.target);} }); },{threshold:0.05}) : null;
$$(".rv").forEach(function(el){ if(rio) rio.observe(el); else el.classList.add("in-view"); });
var prog = document.getElementById("prog");
var tocLinks = $$("#toc a");
var secs = tocLinks.map(function(a){ return document.querySelector(a.getAttribute("href")); });
addEventListener("scroll",function(){
  var h=document.documentElement;
  if(prog) prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";
  var cur=0; secs.forEach(function(s,i){ if(s && s.getBoundingClientRect().top < innerHeight*0.35) cur=i; });
  tocLinks.forEach(function(a,i){ a.classList.toggle("on", i===cur); });
},{passive:true});
tocLinks.forEach(function(a){ a.addEventListener("click",function(e){ e.preventDefault(); document.querySelector(a.getAttribute("href")).scrollIntoView({behavior: reduced?"auto":"smooth"}); }); });
var copyBtn=document.getElementById("copyLink");
if(copyBtn) copyBtn.addEventListener("click",function(e){
  var t=e.target;
  if(navigator.clipboard){ navigator.clipboard.writeText(location.href).then(function(){t.textContent="Copied";},function(){t.textContent="Copy from address bar";}); }
  else t.textContent="Copy from address bar";
});
var srcBtn=document.getElementById("toSources");
if(srcBtn) srcBtn.addEventListener("click",function(){ document.getElementById("sources").scrollIntoView({behavior: reduced?"auto":"smooth"}); });
})();
