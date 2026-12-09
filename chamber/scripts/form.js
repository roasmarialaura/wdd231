const myInfo = new URLSearchParams(window.location.search);

document.querySelector('#results').innerHTML = `
<p>Your name is ${myInfo.get("first")} ${myInfo.get("last")}</p>
<p>Email: ${myInfo.get("email")} </p>
<p>Phone: ${myInfo.get("phone")} </p>
<p>Organization's Name: ${myInfo.get("organization")}</p>

`;
document.getElementById("timestamp").value = new Date().toISOString();