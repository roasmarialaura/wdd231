const display = document.querySelector(".grid-spotlights");

async function getInstrument() {
    try {
        const response = await fetch("data/instrument.json");

        if (!response.ok) {
            throw new Error("Could not fetch instrument.json");
        }

        const data = await response.json();

        const instruments = data.instrument;

      
        spotlightMembers.sort(() => Math.random() - 0.5);

        const numberOfMembers = Math.random() < 0.5 ? 2:3;

        const selectedInstruments = spotlightMembers.slice(0, numberOfMembers);

        displayMembers(selectedMembers);

    } catch (error) {
        console.error("Error loading instruments:", error);
    }
}
getInstrument();