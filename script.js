// ===========================
// LOADER
// ===========================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.display = "none";
    }, 1500);
});

// ===========================
// NAVIGATION MENU (Array)
// ===========================

const menus = [
    {name:"Home", link:"#home"},
    {name:"Pages", link:"#about"},
    {name:"Gallery", link:"#gallery"},
    {name:"Games", link:"#games"},
    {name:"Blog", link:"#blog"},
    {name:"Contact", link:"#contact"}
];

const navMenu = document.getElementById("navMenu");

menus.forEach(item => {
    navMenu.innerHTML += `
        <li>
            <a href="${item.link}">${item.name}</a>
        </li>
    `;
});

// ===========================
// GAME DATA (Array)
// ===========================

const games = [

{
name:"PUBG Mobile",
image:"images.jpg",
description:"Battle Royale multiplayer action game."
},

{
name:"Free Fire",
image:"freefire-1686171898799.webp",
description:"Fast-paced survival shooter game."
},

{
name:"Valorant",
image:"71b50f29-5799-4be1-97ef-d58d57c9fe37.jpg",
description:"Competitive tactical FPS game."
},

{
name:"Call Of Duty",
image:"EGS_VALORANT_RiotGames_S2_1200x1600-e555b2ce4ccb46e9ba65f9e9c6869b66.jpg",
description:"Legendary action shooting game."
}

];

// map()

const gameContainer = document.getElementById("gameContainer");

gameContainer.innerHTML = games.map(game =>

`
<div class="game-card">

<img src="${game.image}" alt="">

<h3>${game.name}</h3>

<p>${game.description}</p>

</div>

`

).join("");

// ===========================
// GALLERY
// ===========================

const gallery = [

"71b50f29-5799-4be1-97ef-d58d57c9fe37.jpg",
"images.jpg",
"freefire-1686171898799.webp",
"EGS_VALORANT_RiotGames_S2_1200x1600-e555b2ce4ccb46e9ba65f9e9c6869b66.jpg"

];

const galleryContainer = document.getElementById("galleryContainer");

gallery.forEach(photo=>{

galleryContainer.innerHTML+=`

<img src="${photo}" alt="">

`;

});

// ===========================
// BUTTON EVENT
// ===========================

const joinButton=document.querySelector(".join-btn");

joinButton.addEventListener("click",()=>{

alert("🎮 Welcome to INDIEGA Gaming!");

});

// ===========================
// ABOUT BUTTON
// ===========================

document.querySelector(".about-btn")

.addEventListener("click",()=>{

window.scrollTo({

top:700,

behavior:"smooth"

});

});

// ===========================
// PLAY BUTTON
// ===========================

document.querySelector(".play-btn")

.addEventListener("click",()=>{

alert("Game Loading...");

});

// ===========================
// SEARCH EVENT
// ===========================

document.querySelector(".search-btn")

.addEventListener("click",()=>{

let search=prompt("Search Game");

if(search){

alert("Searching for : "+search);

}

});

// ===========================
// MOBILE MENU
// ===========================

const menuBtn=document.querySelector(".menu-btn");

menuBtn.addEventListener("click",()=>{

if(navMenu.style.display==="block"){

navMenu.style.display="none";

}else{

navMenu.style.display="block";

}

});

// ===========================
// SCROLL EFFECT
// ===========================

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>100){

header.style.background="#111";

}else{

header.style.background="rgba(0,0,0,.4)";

}

});

// ===========================
// SOCIAL ICON EVENT
// ===========================

document.querySelectorAll(".social a")

.forEach(icon=>{

icon.addEventListener("mouseover",()=>{

icon.style.transform="scale(1.2)";

});

icon.addEventListener("mouseout",()=>{

icon.style.transform="scale(1)";

});

});

// ===========================
// FILTER METHOD
// ===========================

const battleGames = games.filter(game =>
game.name.includes("PUBG") ||
game.name.includes("Free")
);

console.log("Battle Games");

console.log(battleGames);

// ===========================
// TIMER
// ===========================

setInterval(()=>{

console.log("Gaming Website Running...");

},10000);

// ===========================
// KEYBOARD EVENT
// ===========================

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

alert("Escape Pressed");

}

});

// ===========================
// DOUBLE CLICK EVENT
// ===========================

document.querySelector(".logo")

.addEventListener("dblclick",()=>{

alert("Welcome Gamer!");

});

// ===========================
// WINDOW RESIZE
// ===========================

window.addEventListener("resize",()=>{

console.log("Width :",window.innerWidth);

});

// ===========================
// DOM LOADED
// ===========================

document.addEventListener("DOMContentLoaded",()=>{

console.log("Website Loaded Successfully");

});