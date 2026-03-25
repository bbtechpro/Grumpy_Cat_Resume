// alert("JS connected!");

// Target the button and the main body
const styleButton = document.getElementById('change-style-btn');
const bodyElement = document.body;

// Add a click event listener
styleButton.addEventListener('click', function() {
    // This one line changes the background, font color, and font via the CSS class
    bodyElement.classList.toggle('grumpy-mode');
    
    // Change button text based on state
    if (bodyElement.classList.contains('grumpy-mode')) {
        styleButton.textContent = "Go Back to Normal";
    } else {
        styleButton.textContent = "Update Attitude";
    }
});
