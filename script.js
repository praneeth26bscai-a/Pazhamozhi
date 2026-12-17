const proverbs = [
 {ta:"முயற்சி திருவினை ஆக்கும்",en:"Persistent effort brings success.",meaning:"Consistent effort can turn a difficult goal into an achievement.",tags:["hard work","effort","success"," முயற்சி","உழைப்பு"]},
 {ta:"பொறுத்தார் பூமி ஆள்வார்",en:"Those who practise patience can achieve great things.",meaning:"Patience and self-control help us face difficult situations.",tags:["patience","wait","waiting","பொறுமை"]},
 {ta:"சிறு துளி பெரு வெள்ளம்",en:"Little drops make a mighty flood.",meaning:"Small efforts collected over time create big results.",tags:["small steps","saving","practice","growth","சிறு","சேமிப்பு"]},
 {ta:"கற்றது கைமண் அளவு, கல்லாதது உலகளவு",en:"What we know is a handful; what we do not know is the world.",meaning:"There is always more to learn, so remain curious and humble.",tags:["knowledge","learning","education","study","கல்வி","அறிவு"]},
 {ta:"ஒன்றுபட்டால் உண்டு வாழ்வு",en:"Unity gives strength.",meaning:"Cooperation and friendship make people stronger.",tags:["friendship","team","unity","together","நட்பு","ஒற்றுமை"]},
 {ta:"எண்ணித் துணிக கருமம்",en:"Think carefully before you act.",meaning:"Consider the consequences before making an important decision.",tags:["decision","think","careful","planning","முடிவு"]}
];
const grid=document.getElementById("proverbGrid");
const search=document.getElementById("searchInput");
function render(list){grid.innerHTML=list.length?list.map((p,i)=>`<article class="proverb-card"><span class="number">PROVERB ${String(i+1).padStart(2,"0")}</span><h3>${p.ta}</h3><div class="english">${p.en}</div><p class="meaning">${p.meaning}</p></article>`).join(""):'<p>No matching proverbs found. Try another word.</p>'}
render(proverbs);
search.addEventListener("input",()=>{const q=search.value.toLowerCase();render(proverbs.filter(p=>(p.ta+" "+p.en+" "+p.meaning+" "+p.tags.join(" ")).toLowerCase().includes(q)))});
document.getElementById("matchButton").addEventListener("click",()=>{
 const story=document.getElementById("storyInput").value.trim();
 const result=document.getElementById("matchResult");
 if(!story){result.innerHTML='<p>Please write a short story or situation first.</p>';return}
 const words=story.toLowerCase();
 let best=null,score=0;
 for(const p of proverbs){let s=p.tags.reduce((n,t)=>n+(words.includes(t.toLowerCase())?1:0),0);if(s>score){score=s;best=p}}
 if(!best) best=proverbs[5];
 result.innerHTML=`<div class="result-card"><span class="eyebrow">A PROVERB FOR YOUR STORY</span><h3>${best.ta}</h3><p><strong>English:</strong> ${best.en}</p><p><strong>Meaning:</strong> ${best.meaning}</p><p><em>Starter version: this is rule-based matching, not AI-generated advice yet.</em></p></div>`;
});
document.getElementById("languageToggle").addEventListener("click",()=>{
 const btn=document.getElementById("languageToggle");
 btn.textContent=btn.textContent==="தமிழ்"?"English":"தமிழ்";
 alert("Language toggle is a visual starter control. Full bilingual page translation can be added in the next version.");
});
