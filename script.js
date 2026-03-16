let count = 0;
let progress = document.querySelector(".progress-bar")
let percent = document.querySelector("#percentText");

setInterval (function(){
    if(count <= 99){
        count ++;
        progress.style.width=`${count}%`
        percent.textContent =`${count}%`
    }
},3)