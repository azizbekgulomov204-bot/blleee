/*=====================================
        PORTFOLIO JS - PART 1
======================================*/

/*==============================
        LOADER
==============================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.style.display = "none";

        },800);

    }

});


/*==============================
        CUSTOM CURSOR
==============================*/

const cursor = document.querySelector(".cursor");

const cursor2 = document.querySelector(".cursor2");

document.addEventListener("mousemove",(e)=>{

    if(cursor){

        cursor.style.left=e.clientX+"px";

        cursor.style.top=e.clientY+"px";

    }

    if(cursor2){

        cursor2.style.left=e.clientX+"px";

        cursor2.style.top=e.clientY+"px";

    }

});


/*==============================
      CURSOR HOVER
==============================*/

const hoverItems=document.querySelectorAll("a,button,.project-card,.skill-card");

hoverItems.forEach(item=>{

item.addEventListener("mouseenter",()=>{

if(cursor){

cursor.style.transform="translate(-50%,-50%) scale(2)";

}

});

item.addEventListener("mouseleave",()=>{

if(cursor){

cursor.style.transform="translate(-50%,-50%) scale(1)";

}

});

});


/*==============================
       STICKY NAVBAR
==============================*/

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.style.background="rgba(5,8,22,.9)";

header.style.backdropFilter="blur(25px)";

header.style.boxShadow="0 10px 30px rgba(0,0,0,.3)";

}else{

header.style.background="rgba(0,0,0,.25)";

header.style.boxShadow="none";

}

});


/*==============================
      ACTIVE MENU
==============================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-180;

const height=section.clientHeight;

if(scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/*==============================
      BACK TO TOP
==============================*/

const topBtn=document.querySelector(".top");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("active");

}else{

topBtn.classList.remove("active");

}

});

if(topBtn){

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

}


/*==============================
      SCROLL PROGRESS
==============================*/

const progress=document.querySelector(".progress");

window.addEventListener("scroll",()=>{

const total=

document.documentElement.scrollHeight-

window.innerHeight;

const percent=

(window.scrollY/total)*100;

if(progress){

progress.style.width=percent+"%";

}

});


/*==============================
      SCROLL REVEAL
==============================*/

const hidden=document.querySelectorAll(

".skill-card,.project-card,.about-info div,.service-card,.certificate-card,.gallery-item,.testimonial-card,.price-card,.blog-card"

);

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hidden.forEach(item=>{

item.classList.add("hidden");

observer.observe(item);

});


/*==============================
      CONSOLE
==============================*/

console.log("%cPortfolio Loaded Successfully",

"color:#00e0ff;font-size:18px;font-weight:bold;");

/*=====================================
        PORTFOLIO JS - PART 2
======================================*/

/*==============================
        MOBILE MENU
==============================*/

const menuBtn = document.querySelector(".menu");
const navMenu = document.querySelector(".nav-links");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navMenu.classList.toggle("showMenu");

    });

}

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navMenu.classList.remove("showMenu");

    });

});


/*==============================
        THEME TOGGLE
==============================*/

const themeBtn=document.getElementById("theme-toggle");

const darkSwitch=document.getElementById("darkMode");

function toggleTheme(){

    document.body.classList.toggle("light-mode");

}

if(themeBtn){

themeBtn.onclick=toggleTheme;

}

if(darkSwitch){

darkSwitch.onchange=toggleTheme;

}


/*==============================
        SETTINGS PANEL
==============================*/

const settingBtn=document.querySelector(".settings-btn");

const settingPanel=document.querySelector(".settings-panel");

if(settingBtn){

settingBtn.onclick=()=>{

settingPanel.classList.toggle("open");

};

}


/*==============================
        FAQ
==============================*/

const faq=document.querySelectorAll(".faq-item");

faq.forEach(item=>{

const question=item.querySelector(".faq-question");

question.onclick=()=>{

item.classList.toggle("active");

};

});


/*==============================
        MUSIC PLAYER
==============================*/

const music=document.getElementById("bgMusic");

const musicBtn=document.querySelector(".music-btn");

let play=false;

if(musicBtn){

musicBtn.onclick=()=>{

if(play){

music.pause();

musicBtn.innerHTML='<i class="ri-volume-up-fill"></i>';

}else{

music.play();

musicBtn.innerHTML='<i class="ri-volume-mute-fill"></i>';

}

play=!play;

};

}


/*==============================
      GALLERY EFFECT
==============================*/

document.querySelectorAll(".gallery-item img")

.forEach(image=>{

image.addEventListener("click",()=>{

image.classList.toggle("zoom");

});

});


/*==============================
        COUNTER
==============================*/

const numbers=document.querySelectorAll(".stat-card h2");

numbers.forEach(counter=>{

const update=()=>{

const target=parseInt(counter.innerText);

let count=parseInt(counter.getAttribute("data-count"))||0;

const speed=Math.ceil(target/40);

if(count<target){

count+=speed;

counter.setAttribute("data-count",count);

counter.innerText=count+"+";

setTimeout(update,40);

}else{

counter.innerText=target+"+";

}

};

update();

});


/*==============================
       BUTTON RIPPLE
==============================*/

document.querySelectorAll("button,.hero-btn a")

.forEach(btn=>{

btn.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

const rect=btn.getBoundingClientRect();

ripple.style.left=(e.clientX-rect.left)+"px";

ripple.style.top=(e.clientY-rect.top)+"px";

ripple.className="ripple";

btn.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});


/*==============================
      PARALLAX IMAGE
==============================*/

window.addEventListener("mousemove",(e)=>{

const image=document.querySelector(".image-box");

if(image){

const x=(window.innerWidth/2-e.clientX)/35;

const y=(window.innerHeight/2-e.clientY)/35;

image.style.transform=

`rotateY(${x}deg) rotateX(${-y}deg)`;

}

});


/*==============================
      TYPING TITLE
==============================*/

const typing=document.querySelector(".hero-left h2");

if(typing){

const words=[

"Frontend Developer",

"UI Designer",

"JavaScript Developer",

"Creative Coder"

];

let i=0;

setInterval(()=>{

typing.style.opacity=0;

setTimeout(()=>{

typing.innerText=words[i];

typing.style.opacity=1;

i++;

if(i>=words.length){

i=0;

}

},400);

},2500);

}


/*==============================
        PAGE READY
==============================*/

console.log("%cJS Part 2 Loaded",

"color:#00ff99;font-size:16px;");