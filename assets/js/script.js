function f(name){
    return document.querySelector(name);
}

// timer
let hour = f("#hour");
let min = f("#min");
let sec = f("#sec");
let hour_meter = 8;
let min_meter = 35;
let sec_meter = 12;
sec.textContent = sec_meter;
min.textContent = min_meter;
hour.textContent = hour_meter;
let timer = setInterval(() => {
    if(sec_meter == 0) {
        sec_meter = 59;
        min_meter--;
    }
    else {
        sec_meter--;
    }
    if(min_meter == -1) {
        min_meter = 59;
        hour_meter--;
    }
    sec.textContent = sec_meter;
    min.textContent = min_meter;
    hour.textContent = hour_meter;
    if (hour_meter == 0 && min_meter == 0 && sec_meter == 0) {
    clearInterval(timer);
}
}, 1000);
// timer end

// stopwatch
let stopwatch = f("#stopwatch");
let stopwatch_sec = 0;
stopwatch.textContent = stopwatch_sec;
setInterval(()=>{
    stopwatch_sec++;
    stopwatch.textContent = stopwatch_sec;
}, 1000);
// stopwatch end

// alert form
let form = f(".mailing-form");
let input = form.querySelector('input');
form.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Мы уже идем за вами...");
    input.value = "";
})
// alert form end

// alert call
let call = f('#call');
call.addEventListener("click", () =>{
    alert('Мы уже знаем ваш номер, ожидайте звонка)')
})
// alert call end

// alert discount
let discount = f('#discount');
discount.addEventListener("click", () =>{
    alert('Промокод уже лежит у вас на столе. В следующий раз закрывайте дверь.')
})
// alert discount end
 
// jump scare
let scareimg = f('.scare');
let scare_faces = ['assets/image/scare/scare1.jpg', 'assets/image/scare/scare2.jpg','assets/image/scare/scare3.jpg', 'assets/image/scare/scare4.jpg', 'assets/image/scare/scare5.jpg'];
let scare_timer = 0;
let calm = false;
let btn_calm = f('#calm');
let catalog_btns = document.querySelectorAll('.catalog-text button');
catalog_btns.forEach(btn => {
    btn.addEventListener('click', ()=> {
        if(calm) {
            return;
        };
        setTimeout(()=> {
            jumpscare();
        }, 1000);
    })
})
btn_calm.addEventListener("click", ()=> {
    calm = !calm;
    btn_calm.textContent = calm ? "Вернуть страх" : "Мне слишком страшно";
});
function jumpscare() {
    scareimg.src = scare_faces[Math.floor(Math.random()*scare_faces.length)];
    scareimg.classList.add('on');
    setTimeout(()=> {
        scareimg.classList.remove('on');
    }, 80);
}
setInterval(() => {
    if(calm) {
        return;
    };
    scare_timer++;
    if (scare_timer == 11) {
        jumpscare();
        scare_timer = 0;
    }
}, 1000);
// jump scare end
