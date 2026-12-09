"use strict";
const $=id=>document.getElementById(id);
function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function url(v){try{const u=new URL(v,location.href);return ["https:","http:","mailto:"].includes(u.protocol)?u.href:null}catch{return null}}
function link(item){const a=el("a",item.label,item.primary?"primary":"");const u=url(item.href);if(u)a.href=u;return a}
function links(id,items){$(id).replaceChildren(...(items||[]).filter(i=>url(i.href)).map(link))}
const root=document.documentElement;try{root.dataset.theme=localStorage.getItem("nb-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch{}
$("theme").onclick=()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("nb-theme",root.dataset.theme)}catch{}};
async function init(){const response=await fetch("content.json");if(!response.ok)throw Error("Content unavailable");const d=await response.json();const h=d.hero;
$("role").textContent=h.role;$("summary").textContent=h.summary;const portrait=url(h.profileImage);if(portrait)$("portrait").src=portrait;
links("actions",[...(h.cv?[{label:"Download CV",href:h.cv,primary:true}]:[]),...(h.actions||[])]);
links("profiles",d.profileLinks.filter(x=>["ORCID","ResearchGate","RePEc / IDEAS","Google Scholar"].includes(x.label)));
$("bio").replaceChildren(...d.about.map(x=>el("p",x)));$("tags").replaceChildren(...d.focusAreas.map(x=>el("span",x)));
$("projects").replaceChildren(...(d.projects||[]).map(x=>{const n=el("article",null,"project");n.append(el("p",x.period,"kicker"),el("h3",x.title),el("p",x.text));if(x.link)n.append(link({label:"Project details ↗",href:x.link}));return n}));
$("areas").replaceChildren(...d.research.map(x=>{const n=el("article",null,"tile");n.append(el("h3",x.title),el("p",x.text));return n}));
for(const k of ["type","year"]){for(const v of [...new Set(d.publications.map(p=>p[k]))].sort().reverse()){const o=el("option",v);o.value=v;$(k).append(o)}}
function papers(){const q=$("query").value.toLowerCase();const found=d.publications.filter(p=>(!$("type").value||p.type===$("type").value)&&(!$("year").value||p.year===$("year").value)&&[p.title,p.authors,p.abstract].join(" ").toLowerCase().includes(q));$("papers").replaceChildren(...found.map(p=>{const n=el("article",null,"paper");n.append(el("span",p.year+" · "+p.type,"kicker"),el("h3",p.title),el("p",p.authors+" · "+p.venue));if(p.abstract){const det=el("details");det.append(el("summary","Abstract"),el("p",p.abstract));n.append(det)}const row=el("div",null,"links");for(const l of p.links||[])row.append(link(l));const b=el("button","Copy citation");b.onclick=async()=>{try{await navigator.clipboard.writeText(p.authors+" ("+p.year+"). "+p.title+". "+p.venue+". "+(p.links?.[0]?.href||""));b.textContent="Copied"}catch{b.textContent="Copy unavailable"}};row.append(b);n.append(row);return n}));if(!found.length)$("papers").append(el("p","No matching publications."))}
for(const k of ["query","type","year"])$(k).addEventListener("input",papers);papers();
$("timeline").replaceChildren(...d.timeline.map(x=>{const n=el("article",null,"entry"),body=el("div");body.append(el("h3",x.title),el("p",x.institution),el("p",x.description));n.append(el("time",x.period),body);return n}));
$("contacttext").textContent=d.contact.text;links("contactlinks",d.contact.actions);links("alllinks",d.profileLinks);$("footer").textContent=d.footer;}
init().catch(e=>{$("error").textContent="The academic content could not be loaded. Please reload the page.";console.error(e)});