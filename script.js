// ===== SET BIRTHDAY DATE HERE =====
const birthdayDate = new Date("March 01, 2026 15:00:00");
// CHANGE this date to his real birthday

// ===== PASSWORD =====
const password = "roha123";
// CHANGE this if you want

// COUNTDOWN
function startCountdown(){
    const countdown = document.getElementById("countdown");
    const input = document.getElementById("passwordInput");
    const btn = document.getElementById("unlockBtn");

    const interval = setInterval(()=>{
        const now = new Date().getTime();
        const distance = birthdayDate - now;

        if(distance <= 0){
            clearInterval(interval);
            countdown.innerHTML="🎉 It's Time 🎉";
            input.disabled=false;
            btn.disabled=false;
            btn.innerHTML="Unlock ❤️";
            return;
        }

        const hours=Math.floor((distance%(1000*60*60*24))/(1000*60*60));
        const minutes=Math.floor((distance%(1000*60*60))/(1000*60));
        const seconds=Math.floor((distance%(1000*60))/1000);

        countdown.innerHTML=hours+"h "+minutes+"m "+seconds+"s ";
    },1000);
}

// PASSWORD CHECK
function checkPassword(){
    if(document.getElementById("passwordInput").value===password){
        document.getElementById("password-screen").style.display="none";
        document.getElementById("main-content").style.display="block";
        document.getElementById("bgMusic").play();
        showPopup();
        typeWriter();
        slideshow();
        createHearts();
        startEffects();
    } else {
        alert("Wrong Password 😜");
    }
}

// POPUP
function showPopup(){
    document.getElementById("lovePopup").style.display="flex";
}
function closePopup(){
    document.getElementById("lovePopup").style.display="none";
}

// TYPEWRITER
function typeWriter(){
    const text="Happy Birthday My King 👑❤️";
    let i=0;
    function typing(){
        if(i<text.length){
            document.getElementById("typewriter").innerHTML+=text.charAt(i);
            i++;
            setTimeout(typing,100);
        }
    }
    typing();
}

// SLIDESHOW
function slideshow(){
    let slides=document.getElementsByClassName("slides");
    let index=0;
    function show(){
        for(let i=0;i<slides.length;i++)
            slides[i].style.display="none";
        index++;
        if(index>slides.length) index=1;
        slides[index-1].style.display="block";
        setTimeout(show,2000);
    }
    show();
}

// HEARTS
function createHearts(){
    const container=document.querySelector(".hearts");
    setInterval(()=>{
        const heart=document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML="❤️";
        heart.style.left=Math.random()*100+"vw";
        heart.style.fontSize=(Math.random()*20+10)+"px";
        heart.style.animationDuration=(Math.random()*3+2)+"s";
        container.appendChild(heart);
        setTimeout(()=>heart.remove(),5000);
    },300);
}

// CONFETTI + FIREWORKS
function startEffects(){
    const canvas=document.getElementById("effects");
    const ctx=canvas.getContext("2d");
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

    let particles=[];
    for(let i=0;i<100;i++){
        particles.push({
            x:Math.random()*canvas.width,
            y:Math.random()*canvas.height,
            r:Math.random()*4+2,
            color:`hsl(${Math.random()*360},100%,50%)`,
            speed:Math.random()*3+1
        });
    }

    function draw(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        particles.forEach(p=>{
            ctx.beginPath();
            ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
            ctx.fillStyle=p.color;
            ctx.fill();
            p.y+=p.speed;
            if(p.y>canvas.height) p.y=0;
        });
        requestAnimationFrame(draw);
    }
    draw();
}

function showSurprise(){
    const msg = document.getElementById("surprise-message");
    msg.style.display = "block";
    msg.style.opacity = "0";
    msg.style.transition = "opacity 1s";

    setTimeout(() => {
        msg.style.opacity = "1";
    }, 100);
}

window.onload=startCountdown;
