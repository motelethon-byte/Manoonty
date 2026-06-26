// رسالة البداية
const text =
"لو وصلتي للصفحة دي... يبقى لسه عندي أمل إنك تسمعي قلبي. ❤️";

let i = 0;
const typing = document.getElementById("typing");

function typeWriter() {
    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 60);
    }
}

typeWriter();

const startBtn = document.getElementById("start");
const message = document.getElementById("message");
const music = document.getElementById("music");

startBtn.onclick = () => {

    message.style.display = "block";

    message.scrollIntoView({
        behavior: "smooth"
    });

    // تشغيل الموسيقى (لو أضفت music.mp3)
    music.play().catch(() => {});
};

// قلوب متطايرة
function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML=Math.random()>0.5?"❤️":"🌹";

    heart.style.left=Math.random()*100+"vw";

    heart.style.bottom="-40px";

    heart.style.fontSize=(20+Math.random()*25)+"px";

    heart.style.animationDuration=(4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);

}

setInterval(createHeart,300);


// ألعاب نارية
const forgive=document.getElementById("forgive");

forgive.onclick=()=>{

    for(let n=0;n<15;n++){

        let x=Math.random()*window.innerWidth;
        let y=Math.random()*window.innerHeight*0.7;

        for(let i=0;i<40;i++){

            const p=document.createElement("div");

            p.className="fire";

            p.style.left=x+"px";
            p.style.top=y+"px";

            const dx=(Math.random()-0.5)*300+"px";
            const dy=(Math.random()-0.5)*300+"px";

            p.style.setProperty("--x",dx);
            p.style.setProperty("--y",dy);

            p.style.background=`hsl(${Math.random()*360},100%,60%)`;

            document.body.appendChild(p);

            setTimeout(()=>{
                p.remove();
            },1200);

        }

    }

    setTimeout(()=>{

        document.querySelector(".glass").innerHTML=`

        <h1 style="font-size:55px;">❤️ شكراً يا منونتي ❤️</h1>

        <p style="font-size:26px;line-height:2;margin-top:30px;">

        أنا أسعد إنسان لو ابتسامتك رجعت تاني.

        <br><br>

        أوعدك...

        إني أكون سبب ضحكتك مش دموعك.

        <br><br>

        بحبك...

        وهفضل أختارك كل يوم.

        <br><br>

        ❤️ محمود ❤️

        </p>

        `;

    },1800);

};