const buttonOne = document.getElementById('welcome');
const mainEl = document.getElementsByTagName("main")[0];

buttonOne.addEventListener('click', function(e) {
    e.preventDefault();
    this.classList.add("fade-out-el");
    console.log( document.getElementsByTagName("body")[0] );
    mainEl.classList.add("fade-out-bg");
    main();
});

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function scrollingText(container) {
    let height = window.innerHeight;
    let containerPos = -150;
    while (75 > containerPos) {
        container.style.top = containerPos + 1 + "px";
        await sleep(10);
        containerPos++;
    }
}

async function main() {
    const p1 = await sleep(1200);
    console.log(mainEl);
    buttonOne.remove();
    mainEl.classList.toggle("bg-one");
    mainEl.classList.toggle("fade-out-bg");
    mainEl.classList.add("bg-two");
    mainEl.classList.add("ease-in-bg");

    let d1 = document.createElement("div");
    d1.classList.add("center-scrolling-text");
    d1.id = "mydiv";

    let msgEl = document.createElement('p');
    let break1 =
    msgEl.textContent += "Thank you for being a great Mom, Teacher, and role model. You're heart, personality, work ethic, and vast trivia knowledge (there could be many more positive traits and commas here) are admirable and inspiring. You go above and beyond for myself and others. The world is a better place with you in it.";
    d1.appendChild(msgEl);
    await sleep(750);
    mainEl.appendChild(d1);
    scrollingText( document.getElementById("mydiv") ) ;
}