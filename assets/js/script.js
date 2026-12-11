function f(name) {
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
// alert discount