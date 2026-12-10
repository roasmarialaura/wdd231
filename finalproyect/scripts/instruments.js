import {instruments} from '../data/instruments.mjs'
console.log(instruments)
const showHere = document.querySelector("#allInstruments")

const visitMessage = document.querySelector("#visitMessage");
const now = Date.now();
const lastVisit = localStorage.getItem("lastVisit");

if (lastVisit === null) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} 
else {
    const timeDifference = now - Number(lastVisit);
     const oneDay = 24 * 60 * 60 * 1000;

    if (timeDifference < oneDay) {
    
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
       
        const daysPassed = Math.floor(timeDifference / oneDay);
        const dayWord = daysPassed === 1 ? "day" : "days";

        visitMessage.textContent =
            `You last visited ${daysPassed} ${dayWord} ago.`;
    }
}
localStorage.setItem("lastVisit", now);

function displayItems(instruments) {
    instruments.forEach(x => {
        const thecard = document.createElement('div')
        const thephoto = document.createElement('img')
        thephoto.src = `images/${x.image_url}`
        thephoto.alt = x.name
        thephoto.loading = "lazy"
        thecard.appendChild(thephoto)
        const thetitle = document.createElement('h2')
        thetitle.innerText = x.name
        thecard.appendChild(thetitle)
        const thedesc = document.createElement('p')
        thedesc.innerText = x.description
        thecard.appendChild(thedesc)
        const theclass = document.createElement('h3')
        theclass.innerText = x.classification
        thecard.appendChild(theclass)

        showHere.appendChild(thecard)
    });
}

displayItems(instruments);