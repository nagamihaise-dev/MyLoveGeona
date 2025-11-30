// Correct passcode
const correctPasscode = "love";

const passInput = document.getElementById("passcode-input");
const btn = document.getElementById("submit-passcode");
const error = document.getElementById("error-message");

btn.addEventListener("click", () => {
    if (passInput.value === correctPasscode) {
        
        // Hide passcode screen
        document.getElementById("passcode-screen").style.display = "none";

        // Show loader animation
        document.getElementById("loader").style.display = "block";

        // After 5 seconds, hide loader & show homepage
        setTimeout(() => {
            document.getElementById("loader").style.display = "none";
            document.getElementById("homepage").style.display = "block";
        }, 5000);

    } else {
        error.style.display = "block";
    }
});


// Show sections
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.style.display = 'none');
    document.getElementById(sectionId).style.display = 'block';
}

// Reveal love letter
document.getElementById('reveal-letter').addEventListener('click', function() {
    document.getElementById('letter-message').style.display = 'block';
});

// Save notes (locally in browser)
function saveNotes() {
    const notes = document.getElementById('notes-textarea').value;
    localStorage.setItem('userNotes', notes);
    document.getElementById('save-status').textContent = 'Notes saved!';
    setTimeout(() => document.getElementById('save-status').textContent = '', 2000);
}

// Load notes on page load
window.addEventListener('load', function() {
    const savedNotes = localStorage.getItem('userNotes');
    if (savedNotes) {
        document.getElementById('notes-textarea').value = savedNotes;
    }
});