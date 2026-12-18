const profiles=[
{id:"P101",name:"Ananya S.",initials:"AS",age:25,city:"Chennai",education:"M.E. Computer Science",job:"Software Developer",score:94},
{id:"P102",name:"Kavya M.",initials:"KM",age:24,city:"Coimbatore",education:"M.Sc. Mathematics",job:"Data Analyst",score:89},
{id:"P103",name:"Divya R.",initials:"DR",age:26,city:"Madurai",education:"B.E. Electronics",job:"Engineer",score:86},
{id:"P104",name:"Nithya K.",initials:"NK",age:23,city:"Chennai",education:"MBA",job:"HR Executive",score:82}];
let responses=JSON.parse(localStorage.getItem("clientResponses")||"{}");
const $=id=>document.getElementById(id);
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2500)}
function render(){
$("dashboardMatches").innerHTML=profiles.slice(0,3).map(p=>`<div class="mini-match"><span class="person">${p.initials}</span><div><b>${p.name}</b><small>${p.age} years · ${p.city}</small></div><span class="score">${p.score}%</span></div>`).join("");
$("allMatches").innerHTML=profiles.map(p=>`<article class="match-card"><div class="match-head"><span class="person">${p.initials}</span><div><h3>${p.name}</h3><small>${p.id} · ${p.age} years · ${p.city}</small></div><span class="score">${p.score}%</span></div><div class="match-meta"><div><span>Education</span><b>${p.education}</b></div><div><span>Occupation</span><b>${p.job}</b></div></div><div class="actions"><button class="primary" onclick="respond('${p.id}','Interested')">Express interest</button><button class="secondary" onclick="respond('${p.id}','Passed')">Pass</button></div>${responses[p.id]?`<p class="response">Your response: <b>${responses[p.id]}</b></p>`:""}</article>`).join("");
$("matchCount").textContent=profiles.length;
const entries=Object.entries(responses);
$("interestCount").textContent=entries.filter(x=>x[1]==="Interested").length;
$("interestRows").innerHTML=entries.length?entries.map(([id,r])=>{let p=profiles.find(x=>x.id===id);return `<tr><td><b>${p?.name||id}</b><br>${id}</td><td>${p?.score||"—"}%</td><td><span class="tag">${r}</span></td></tr>`}).join(""):`<tr><td colspan="3">You have not responded to any suggested profiles yet.</td></tr>`;
}
function respond(id,value){responses[id]=value;localStorage.setItem("clientResponses",JSON.stringify(responses));render();toast(value==="Interested"?"Your interest has been recorded.":"Profile marked as passed.")}
function openPage(page){document.querySelectorAll(".page").forEach(x=>x.classList.add("hidden"));$(page+"Page").classList.remove("hidden");document.querySelectorAll(".nav-link").forEach(x=>x.classList.toggle("active",x.dataset.page===page));document.querySelector(".top-title").textContent=({dashboard:"Client Dashboard",profile:"My Profile",matches:"Suggested Matches",interests:"Interests",messages:"Messages",stories:"Success Stories"})[page];document.querySelector(".sidebar").classList.remove("open")}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>openPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>openPage(b.dataset.go)));
$("menuBtn").addEventListener("click",()=>$("appView").querySelector(".sidebar").classList.toggle("open"));
$("loginForm").addEventListener("submit",e=>{e.preventDefault();if($("clientId").value.trim().toUpperCase()!=="MB1024"){toast("Demo login uses Client ID MB1024.");return}$("loginView").classList.add("hidden");$("appView").classList.remove("hidden");openPage("dashboard")});
$("logoutBtn").addEventListener("click",()=>{$("appView").classList.add("hidden");$("loginView").classList.remove("hidden");$("loginForm").reset()});
render();
