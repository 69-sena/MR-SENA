var PROFILE={email:"404NotFound",github:"https://github.com/69-sena",linkedin:"",telegram:"https://t.me/MR_SENA69"};
var WORKS=[
{type:"Exploit Intelligence",title:"Roblox Exploitation Research",desc:"Research, analysis, and technical insights into Roblox exploits and other game environments.",tag:"ORIGIN"},
{type:"Development",title:"Custom Game Tools",desc:"Collection of custom-built tools, utilities, and technical projects for various games.",tag:"DEV"},
{type:"Publications",title:"Reverse Engineering Archives",desc:"Technical documentation, research findings, and insights into game systems and technology.",tag:"DOCS"}];
(function(){
var tty=document.getElementById("tty"),lines=[["role","exploit professional"],["since","2021"],["focus","reverse engineering, exploit development"],["status","open for contact"]];
var full=lines.map(function(l){return "<span>$</span> "+l[0]+" <b>"+l[1]+"</b>"});
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce){tty.innerHTML=full.join("\n")}else{var i=0;(function step(){if(i>=full.length)return;tty.innerHTML=full.slice(0,++i).join("\n");setTimeout(step,520)})()}
var types=["All"].concat(WORKS.map(function(w){return w.type}).filter(function(v,i,a){return a.indexOf(v)===i}));
var chips=document.querySelector(".chips"),box=document.getElementById("works");
WORKS.forEach(function(w){var r=document.createElement("div");r.className="row";r.dataset.type=w.type;
var h=document.createElement("h4");h.textContent=w.title;var t=document.createElement("span");t.className="tg";t.textContent=w.tag;
var p=document.createElement("p");p.textContent=w.desc;r.append(h,t,p);box.append(r)});
types.forEach(function(n,k){var b=document.createElement("button");b.className="chip";b.type="button";b.textContent=n;b.setAttribute("aria-pressed",k===0);
b.onclick=function(){chips.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",c===b)});
box.querySelectorAll(".row").forEach(function(r){r.hidden=n!=="All"&&r.dataset.type!==n})};chips.append(b)});
function link(id,u){var a=document.getElementById(id);if(u){a.href=u;a.target="_blank";a.rel="noopener";a.querySelector("small").textContent=u.replace(/^https?:\/\//,"")}}
link("gh",PROFILE.github);link("li",PROFILE.linkedin);link("tg",PROFILE.telegram);
var m=document.getElementById("mail"),note=document.getElementById("mailnote");
if(PROFILE.email)note.textContent=PROFILE.email;
m.onclick=function(){if(!PROFILE.email){note.textContent="Email not set in the script";return}
if(navigator.clipboard){navigator.clipboard.writeText(PROFILE.email).then(function(){note.textContent="Email copied"},function(){note.textContent=PROFILE.email})}else{note.textContent=PROFILE.email}}
document.querySelector("h1").innerHTML=atob("\x63\x32\x56\x75\x59\x53\x41\x38\x5a\x57\x30\x2b\x61\x6d\x56\x74\x59\x6e\x56\x30\x50\x43\x39\x6c\x62\x54\x34\x3d");
})();



