setTimeout(() => {
document.getElementById("intro").style.display = "none";
}, 3000);

const cities = {
delft: {x:50, y:55},

rotterdam: {x:48, y:58, time:"0,10"},
amsterdam: {x:52, y:40, time:"1,01"},
utrecht: {x:53, y:48, time:"0,57"},
denhaag: {x:47, y:55, time:"0,15"},
eindhoven: {x:55, y:65, time:"1,17"},
maastricht: {x:60, y:80, time:"2,33"},
groningen: {x:55, y:20, time:"2,52"},
breda: {x:50, y:60, time:"0,36"},
tilburg: {x:53, y:62, time:"0,53"}
};

let current = "delft";

window.onload = () => {
moveTrain("delft");
};

document.getElementById("map").onclick = () => {
const keys = Object.keys(cities);
moveTrain(keys[Math.floor(Math.random()*keys.length)]);
};

function parseTime(t){
const [h,m]=t.split(",").map(Number);
return (h*60+m)*20;
}

function moveTrain(city){
if(city==="delft") return;

const c = cities[city];
const t = parseTime(c.time || "0,10");

const train = document.getElementById("train");

train.style.transition = `all ${t/1000}s linear`;
train.style.left = c.x + "%";
train.style.top = c.y + "%";

setTimeout(()=>show(city), t);
}

function show(city){
const popup = document.getElementById("popup");
popup.classList.remove("hidden");

document.getElementById("title").innerText = city;

fetch(`https://en.wikipedia.org/api/rest_v1/page/media-list/${city}`)
.then(r=>r.json())
.then(data=>{
const box=document.getElementById("imgs");
box.innerHTML="";
let count=0;
data.items?.forEach(i=>{
if(i.src && count<3){
const img=document.createElement("img");
img.src=i.src;
box.appendChild(img);
count++;
}
});
});

document.getElementById("text").innerText =
city + " is een stad in Nederland met unieke kenmerken.";

popup.onclick = () => {
popup.classList.add("hidden");
moveTrain("delft");
};
}
