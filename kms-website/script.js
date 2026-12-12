var WHATSAPP="";/* digits with country code, e.g. 91XXXXXXXXXX */
var lang="en",pages=["home","about","services","projects","contact"];
var T={
need:{en:"Please enter your name and message.",ta:"உங்கள் பெயரையும் செய்தியையும் உள்ளிடவும்."},
nonum:{en:"WhatsApp number not added yet. Tell Claude your number and it will be connected.",ta:"வாட்ஸ்அப் எண் இன்னும் சேர்க்கப்படவில்லை."},
hi:{en:"Hi! Ask me about construction, renovation or property sales.",ta:"வணக்கம்! கட்டுமானம், புதுப்பித்தல் அல்லது சொத்து விற்பனை பற்றி கேளுங்கள்."},
na:{en:"The AI assistant is not available right now. Please use WhatsApp or the enquiry form.",ta:"AI உதவியாளர் இப்போது கிடைக்கவில்லை. வாட்ஸ்அப் அல்லது விசாரணைப் படிவத்தைப் பயன்படுத்தவும்."},
think:{en:"Thinking…",ta:"யோசிக்கிறேன்…"},
ph:{en:"Ask about our services…",ta:"எங்கள் சேவைகள் பற்றி கேளுங்கள்…"},
send:{en:"Send",ta:"அனுப்பு"}};
var SYS="You are the website assistant for KMS Building Contractor & Real Estate. Services: construction (homes, apartments, commercial buildings), renovation (remodelling, extensions, repainting, repairs), and real estate (plots, houses and apartments to buy or sell). You do not know prices, timelines, address, phone number or past projects: never invent them. For those, say the team will confirm and point to the Contact page or the WhatsApp button. Reply in the language the visitor writes in (English or Tamil), in at most 3 short sentences. Only discuss the company, building, renovation and property topics.";
try{lang=localStorage.getItem("kms-lang")||"en"}catch(e){}
var $=function(i){return document.getElementById(i)};
function apply(){
document.documentElement.lang=lang==="ta"?"ta":"en";
document.querySelectorAll("[data-en]").forEach(function(el){el.innerHTML=el.getAttribute("data-"+lang)});
$("lang").textContent=lang==="en"?"தமிழ்":"English";
$("ci").placeholder=T.ph[lang];$("cs").textContent=T.send[lang];$("note").textContent="";
try{localStorage.setItem("kms-lang",lang)}catch(e){}}
function route(){
var h=location.hash.slice(1);if(pages.indexOf(h)<0)h="home";
pages.forEach(function(p){$("p-"+p).classList.toggle("on",p===h)});
document.querySelectorAll("nav a[data-p]").forEach(function(a){if(a.dataset.p===h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
window.scrollTo(0,0)}
window.addEventListener("hashchange",route);
$("lang").addEventListener("click",function(){lang=lang==="en"?"ta":"en";apply()});
function toast(t){var e=$("toast");e.textContent=t;e.style.display="block";setTimeout(function(){e.style.display="none"},4500)}
$("wab").addEventListener("click",function(){
if(!WHATSAPP){toast(T.nonum[lang]);return}
window.open("https://wa.me/"+WHATSAPP,"_blank","noopener")});
$("f").addEventListener("submit",function(e){
e.preventDefault();
var n=$("n").value.trim(),p=$("p").value.trim(),m=$("m").value.trim(),note=$("note");
if(!n||!m){note.textContent=T.need[lang];return}
if(!WHATSAPP){note.textContent=T.nonum[lang];return}
var txt="Name: "+n+(p?"\nPhone: "+p:"")+"\n"+m;
window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(txt),"_blank","noopener")});
/* AI assistant */
var hist=[],smp,greeted=false,busy=false;
function add(c,t){var d=document.createElement("div");d.className="m "+c;d.textContent=t;$("log").appendChild(d);$("log").scrollTop=1e6;return d}
function setChat(o){$("chat").classList.toggle("open",o);$("aib").setAttribute("aria-expanded",o);
if(o&&!greeted){greeted=true;add("a",T.hi[lang])}if(o)$("ci").focus()}
$("aib").addEventListener("click",function(){setChat(!$("chat").classList.contains("open"))});
$("cx").addEventListener("click",function(){setChat(false)});
$("cf").addEventListener("submit",async function(e){
e.preventDefault();var q=$("ci").value.trim();if(!q||busy)return;
$("ci").value="";add("u",q);var b=add("a",T.think[lang]);busy=true;
try{if(smp===undefined)smp=(window.claude&&window.claude.use)?await window.claude.use("sample"):null}catch(x){smp=null}
if(!smp){b.textContent=T.na[lang];busy=false;return}
hist.push("Visitor: "+q);
try{
var r=await smp(SYS+"\n\nConversation so far:\n"+hist.slice(-8).join("\n")+"\nAssistant:",{cache:false,modelTier:"quick",onText:function(o){b.textContent=o.text}});
b.textContent=r.text;hist.push("Assistant: "+r.text);
}catch(x){b.textContent=T.na[lang]}
busy=false});
apply();route();
