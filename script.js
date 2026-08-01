/*=========================================================
OUR JOURNEY V2
SCRIPT.JS
PART 1
=========================================================*/

/*=========================================================
ELEMENTS
=========================================================*/

const passwordScreen = document.getElementById("passwordScreen");
const passwordInput = document.getElementById("passwordInput");
const unlockButton = document.getElementById("unlockButton");
const passwordError = document.getElementById("passwordError");

const intro = document.getElementById("intro");

const beginButton = document.getElementById("beginJourney");

/*=========================================================
PASSWORD
=========================================================*/

const correctPassword = "14/10/2023";

/*=========================================================
PASSWORD CHECK
=========================================================*/

unlockButton.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        unlockWebsite();

    }

});

function unlockWebsite(){

    const entered = passwordInput.value
        .replace(/\s+/g,"")
        .trim();

    if(entered===correctPassword){

        passwordError.textContent="";

        passwordScreen.style.opacity="0";

        setTimeout(()=>{

    passwordScreen.style.display = "none";

    document.body.classList.remove("locked");

    playIntro();

},800);

    }

    else{

        passwordError.textContent="That's not our day ❤️";

        passwordInput.animate([

            {transform:"translateX(-8px)"},

            {transform:"translateX(8px)"},

            {transform:"translateX(-6px)"},

            {transform:"translateX(6px)"},

            {transform:"translateX(0)"}

        ],{

            duration:450

        });

    }

}

/*=========================================================
INTRO
=========================================================*/

function playIntro(){

    intro.classList.add("active");

    setTimeout(()=>{

        intro.style.opacity="0";

    },4200);

    setTimeout(()=>{

    intro.style.display="none";

    document.getElementById("hero").style.display="flex";

    document.body.style.overflowY="auto";

},5000);

}

/*=========================================================
LOCK SCROLL
=========================================================*/

document.body.style.overflow="hidden";
document.body.classList.add("locked");

/*=========================================================
FOCUS INPUT
=========================================================*/

window.addEventListener("load",()=>{

    setTimeout(()=>{

        passwordInput.focus();

    },1200);

});

/*=========================================================
RELATIONSHIP TIMER
=========================================================*/

const relationshipDate =
new Date("2023-10-14T18:00:00");

const yearsEl=document.getElementById("years");
const monthsEl=document.getElementById("months");
const daysEl=document.getElementById("days");
const hoursEl=document.getElementById("hours");

function updateTimer(){

    const now=new Date();

    let years=
    now.getFullYear()-relationshipDate.getFullYear();

    let months=
    now.getMonth()-relationshipDate.getMonth();

    let days=
    now.getDate()-relationshipDate.getDate();

    if(days<0){

        months--;

        const previousMonth=
        new Date(

            now.getFullYear(),

            now.getMonth(),

            0

        ).getDate();

        days+=previousMonth;

    }

    if(months<0){

        years--;

        months+=12;

    }

    const totalHours=
    Math.floor(

        (now-relationshipDate)/1000/60/60

    )%24;

    yearsEl.textContent=years;
    monthsEl.textContent=months;
    daysEl.textContent=days;
    hoursEl.textContent=totalHours;

}

updateTimer();

setInterval(updateTimer,1000);

/*=========================================================
BEGIN JOURNEY
=========================================================*/

if(beginButton){

beginButton.addEventListener("click",()=>{

document.querySelector("#chapterOne")

.scrollIntoView({

behavior:"smooth"

});

});

}
/*=========================================================
OUR JOURNEY V2
SCRIPT.JS
PART 2
=========================================================*/


/*=========================================================
GENERATE STARS
=========================================================*/

const starsContainer=document.querySelector(".stars");

if(starsContainer){

for(let i=0;i<180;i++){

const star=document.createElement("div");

star.classList.add("star");

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

const size=(Math.random()*2)+1;

star.style.width=size+"px";

star.style.height=size+"px";

star.style.animationDelay=Math.random()*5+"s";

star.style.animationDuration=

3+Math.random()*5+"s";

starsContainer.appendChild(star);

}

}

/*=========================================================
GENERATE HEARTS
=========================================================*/

const heartsContainer=document.querySelector(".hearts");

if(heartsContainer){

const heartIcons=[

"❤",

"♡",

"♥"

];

for(let i=0;i<45;i++){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML=

heartIcons[

Math.floor(

Math.random()*heartIcons.length

)

];

heart.style.left=

Math.random()*100+"%";

heart.style.fontSize=

14+Math.random()*26+"px";

heart.style.animationDuration=

12+Math.random()*12+"s";

heart.style.animationDelay=

Math.random()*10+"s";

heart.style.opacity=

0.08+Math.random()*0.18;

heartsContainer.appendChild(heart);

}

}

/*=========================================================
SCROLL REVEAL
=========================================================*/

const revealElements=

document.querySelectorAll(

".reveal,.reveal-left,.reveal-right,.reveal-zoom"

);

const revealObserver=

new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},

{

threshold:.15

}

);

revealElements.forEach(el=>{

revealObserver.observe(el);

});

/*=========================================================
PARALLAX HERO
=========================================================*/

const heroImage=

document.querySelector(".hero-image");

window.addEventListener("scroll",()=>{

const offset=

window.pageYOffset;

if(heroImage){

heroImage.style.transform=

`translateY(${offset*0.25}px) scale(1.08)`;

}

});

/*=========================================================
IMAGE REVEAL
=========================================================*/

const images=

document.querySelectorAll(

"img"

);

const imageObserver=

new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:

"translateY(40px) scale(.95)"

},

{

opacity:1,

transform:

"translateY(0) scale(1)"

}

],{

duration:900,

fill:"forwards",

easing:"ease"

});

imageObserver.unobserve(

entry.target

);

}

});

},

{

threshold:.2

}

);

images.forEach(img=>{

imageObserver.observe(img);

});

/*=========================================================
SECTION TITLE FADE
=========================================================*/

const headings=

document.querySelectorAll(

".chapter-heading"

);

const headingObserver=

new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(30px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:800,

fill:"forwards"

});

headingObserver.unobserve(

entry.target

);

}

});

},

{

threshold:.4

}

);

headings.forEach(h=>{

headingObserver.observe(h);

});

/*=========================================================
PHOTO HOVER TILT
=========================================================*/

const timelineCards=document.querySelectorAll(

".timeline-card,.polaroid"

);

timelineCards.forEach(card=>{

card.addEventListener(

"mousemove",

e=>{

const rect=

card.getBoundingClientRect();

const x=

e.clientX-rect.left;

const y=

e.clientY-rect.top;

const rotateY=

((x/rect.width)-0.5)*8;

const rotateX=

((y/rect.height)-0.5)*-8;

card.style.transform=

`perspective(800px)
 rotateX(${rotateX}deg)
 rotateY(${rotateY}deg)
 translateY(-8px)`;

});

card.addEventListener(

"mouseleave",

()=>{

card.style.transform="";

});

});
/*=========================================================
OUR JOURNEY V2
SCRIPT.JS
PART 3
TIMELINE ENGINE
=========================================================*/

const timelineWrapper =
document.getElementById("timelineWrapper");

const timeline =
document.getElementById("timeline");

if(timelineWrapper){

let isScrolling = false;

/*====================================
DESKTOP
Mouse wheel becomes horizontal
====================================*/

timelineWrapper.addEventListener("wheel",(e)=>{

    const maxScroll =
    timelineWrapper.scrollWidth -
    timelineWrapper.clientWidth;

    if(maxScroll<=0) return;

    const atBeginning =
    timelineWrapper.scrollLeft<=2;

    const atEnd =
    timelineWrapper.scrollLeft>=
    maxScroll-2;

    if(

        (e.deltaY<0 && !atBeginning)

        ||

        (e.deltaY>0 && !atEnd)

    ){

        e.preventDefault();

        timelineWrapper.scrollLeft+=
        e.deltaY;

    }

},{passive:false});

/*====================================
Drag with Mouse
====================================*/

let isDown=false;

let startX;

let scrollLeft;

timelineWrapper.addEventListener("mousedown",(e)=>{

    isDown=true;

    timelineWrapper.style.cursor="grabbing";

    startX=e.pageX-timelineWrapper.offsetLeft;

    scrollLeft=timelineWrapper.scrollLeft;

});

document.addEventListener("mouseup",()=>{

    isDown=false;

    timelineWrapper.style.cursor="grab";

});

timelineWrapper.addEventListener("mouseleave",()=>{

    isDown=false;

});

timelineWrapper.addEventListener("mousemove",(e)=>{

    if(!isDown) return;

    e.preventDefault();

    const x=e.pageX-timelineWrapper.offsetLeft;

    const walk=(x-startX)*1.8;

    timelineWrapper.scrollLeft=
    scrollLeft-walk;

});

/*====================================
Touch Devices
====================================*/

let touchStart=0;

let touchScroll=0;

timelineWrapper.addEventListener(

"touchstart",

e=>{

touchStart=e.touches[0].pageX;

touchScroll=
timelineWrapper.scrollLeft;

}

);

timelineWrapper.addEventListener(

"touchmove",

e=>{

const current=
e.touches[0].pageX;

const walk=

(current-touchStart)*1.5;

timelineWrapper.scrollLeft=

touchScroll-walk;

}

);

/*====================================
Timeline Reveal
====================================*/

const timelineCards=

document.querySelectorAll(".timeline-card");

const timelineObserver=

new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:

"translateY(80px) rotate(-6deg)"

},

{

opacity:1,

transform:

"translateY(0) rotate(0deg)"

}

],{

duration:700,

fill:"forwards",

easing:"ease"

});

timelineObserver.unobserve(

entry.target

);

}

});

},

{

threshold:.2

}

);

timelineCards.forEach(card=>{

timelineObserver.observe(card);

});

/*====================================
Scroll Hint
====================================*/

const hint=

document.createElement("div");

hint.className="timelineHint";

hint.innerHTML=

"← Scroll sideways through our memories →";

timelineWrapper.after(hint);

}
/*=========================================================
OUR JOURNEY V2
SCRIPT.JS
PART 4
FINAL ENGINE
=========================================================*/


/*=========================================================
OPEN WHEN ENVELOPES
=========================================================*/

const envelopes=document.querySelectorAll(".envelope");

envelopes.forEach(envelope=>{

    envelope.addEventListener("click",()=>{

        envelope.classList.toggle("opened");

    });

});


/*=========================================================
PROPOSAL VIDEO
=========================================================*/

const proposalVideo=document.querySelector(
"#proposal video"
);

if(proposalVideo){

const videoObserver=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(!entry.isIntersecting){

proposalVideo.pause();

}

});

},

{

threshold:.35

}

);

videoObserver.observe(proposalVideo);

}


/*=========================================================
CONTINUOUS HEART GENERATOR
=========================================================*/

function createHeart(){

const container=document.querySelector(".hearts");

if(!container) return;

const heart=document.createElement("div");

heart.className="heart";

const icons=["❤","♥","♡"];

heart.innerHTML=

icons[Math.floor(Math.random()*icons.length)];

heart.style.left=Math.random()*100+"%";

heart.style.fontSize=

(12+Math.random()*28)+"px";

heart.style.animationDuration=

(12+Math.random()*10)+"s";

heart.style.opacity=

0.08+Math.random()*0.15;

container.appendChild(heart);

setTimeout(()=>{

heart.remove();

},23000);

}

setInterval(createHeart,1200);


/*=========================================================
RANDOM STAR TWINKLE
=========================================================*/

const stars=document.querySelectorAll(".star");

setInterval(()=>{

const star=

stars[

Math.floor(Math.random()*stars.length)

];

if(!star) return;

star.animate([

{

opacity:.2,

transform:"scale(.8)"

},

{

opacity:1,

transform:"scale(1.8)"

},

{

opacity:.2,

transform:"scale(.8)"

}

],{

duration:1800

});

},180);


/*=========================================================
ENDING FADE
=========================================================*/

const ending=document.querySelector("#ending");

if(ending){

const endingObserver=

new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

ending.animate([

{

opacity:0,

transform:"translateY(60px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:1500,

fill:"forwards"

});

}

});

},

{

threshold:.25

}

);

endingObserver.observe(ending);

}


/*=========================================================
SMOOTH APPEAR
=========================================================*/

const sections=document.querySelectorAll(

"#chapterOne, \
#fallingInLove, \
#timelineSection, \
#littleThings, \
#adventures, \
#proposal, \
#letter, \
#openWhen, \
#ending"

);



const sectionObserver=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(60px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:900,

fill:"forwards"

});

}

});

},

{

threshold:.12

}

);

sections.forEach(section=>{

sectionObserver.observe(section);

});


/*=========================================================
PHOTO SHIMMER
=========================================================*/

document.querySelectorAll("img").forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.animate([

{

filter:"brightness(1)"

},

{

filter:"brightness(1.08)"

},

{

filter:"brightness(1)"

}

],{

duration:900

});

});

});


/*=========================================================
PRELOAD IMAGES
=========================================================*/

document.querySelectorAll("img").forEach(img=>{

const preload=new Image();

preload.src=img.src;

});


/*=========================================================
INIT
=========================================================*/

function init(){

updateTimer();

}

init();

/*=========================================================
END
=========================================================*/