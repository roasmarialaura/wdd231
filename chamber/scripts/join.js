
const levels = [
    {
        level: 'Non Profit Membership',
        description: "You will receive a nice plaque with the mayor’s stamp on it and and your company will be featured in the semi-annual newsletter.",
        cost: 'Free'
    },
    {
        level: 'Bronze Membership',
        description: "You will receive a nice plaque with the mayor's stamp on it and your company will be featured in the semi-annual newsletter. Additionally, you will have a spot at the semi-annual showcase for associated businesses, which is attended by national investors.",
        cost: '$10 annual'
    },
    {
        level: 'Silver Membership',
        description: "You will receive a nice plaque with the mayor's stamp on it and your company will be featured in the semi-annual newsletter. Additionally, you will have a spot at the semi-annual showcase for associated businesses, which is attended by national investors and you will have a 10% discount on purchases you make at associated businesses.",
        cost: '$20 annual'
    },
    {
        level: 'Gold Membership',
        description: "You will receive a nice plaque bearing the mayor’s seal, and your company will be featured in the semi-annual newsletter. In addition, you will have a spot at the semi-annual showcase for associated businesses—which is attended by national investors—and you will receive a 10% discount on purchases made at participating businesses. As an extra bonus, you will also take part in an exclusive annual event with foreign investors.",
        cost: '$30 annual'
    },
] 


const nonProfit = document.getElementById("nonprofit");
const bronze = document.getElementById("bronze");
const silver = document.getElementById("silver");
const gold = document.getElementById("gold");
const levelDetails = document.getElementById("level-details");


document.getElementById("nonprofit").addEventListener("click", () => {
  displayLevels(levels.filter(l => l.level === "Non Profit Membership"));
});

document.getElementById("bronze").addEventListener("click", () => {
  displayLevels(levels.filter(l => l.level === "Bronze Membership"));
});

document.getElementById("silver").addEventListener("click", () => {
  displayLevels(levels.filter(l => l.level === "Silver Membership"));
});
document.getElementById("gold").addEventListener("click", () => {
  displayLevels(levels.filter(l => l.level === "Gold Membership"));
});

function displayLevelDetails(level) {
    levelDetails.innerHTML = '';
    levelDetails.innerHTML = `
    <h3>${level.level}</h3> 
    <button id="closeModal">❌</button>
   
    <p><strong>Benefics include</strong>: </p>
    
    <p>${level.description}</p>
    <p><strong>Cost</strong>: ${level.cost}</p>
    `;
    levelDetails.showModal();
  
    closeModal.addEventListener("click", () => {
    levelDetails.close();
  });
}

nonProfit.addEventListener("click", () => {
    displayLevelDetails(levels[0]);
});

bronze.addEventListener("click", () => {
    displayLevelDetails(levels[1]);
});

silver.addEventListener("click", () => {
    displayLevelDetails(levels[2]);
});

gold.addEventListener("click", () => {
    displayLevelDetails(levels[3]);
});

