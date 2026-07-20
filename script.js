function sayHello() {
    alert("Hello! Thanks for visiting my portfolio.");
}const text = "Hi, I'm Isaac 👋";
const typing = document.getElementById("typing");

let i = 0;

function type() {
    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 100);
    }
}

type();