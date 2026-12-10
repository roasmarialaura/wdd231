const levels = [
    {
        title: 'Beginner',
        description: 'At this level, children and beginners start by learning fundamental concepts such as socialization, sound exploration, initial engagement with instruments and rhythm, inclusion, and group work.'
        
    },
    {
       title: 'Intermediate',
        description: 'It is a critical transitional stage, moving from "reading notes" to making music together and understanding ones individual role within a large group. It involves developing the ability to quickly decipher more complex musical scores during rehearsals.'
    },
    {
        title: 'Advanced',
        description: 'This is a critical transitional stage, moving from "reading notes" to making music as an ensemble and understanding ones individual role within a large group. It involves developing the ability to quickly decipher more complex scores during rehearsals, as well as the capacity to perform unfamiliar works with minimal margin for error and to react immediately to fine-tuning adjustments.',
        
    }
]

const courseDetails = document.getElementById("course-details");

document.getElementById("beginner").addEventListener("click", () => {
    displayCourseDetails(levels[0]);
});

document.getElementById("intermediate").addEventListener("click", () => {
    displayCourseDetails(levels[1]);
});

document.getElementById("advanced").addEventListener("click", () => {
    displayCourseDetails(levels[2]);
});

function displayCourseDetails(level) {
    
    courseDetails.innerHTML = `
    <button id="closeModal">❌</button>
    <h2>${level.title}</h2>
    <p>${level.description}</p>
    `;
    courseDetails.showModal();
  
    document.getElementById("closeModal").addEventListener("click", () => {
        courseDetails.close();
    });
    
}


