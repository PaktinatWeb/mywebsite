// Dark Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.innerText = "حالت روشن";
    }
    else{
        themeBtn.innerText = "حالت تاریک";
    }

});


// Typing Effect

const text = "طراح سایت وردپرس و توسعه دهنده وب";

let i = 0;

function typing(){

    if(i < text.length){

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typing,100);
    }
}

typing();


// Counter

let count = 0;

const target = 6;

const counter = setInterval(() => {

    count++;

    document.getElementById("projectCount").innerText = count;

    if(count >= target){
        clearInterval(counter);
    }

},300);