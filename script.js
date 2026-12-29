
// Select all checklist checkboxes
const checkboxes = document.querySelectorAll(
    '.checklist-item input[type="checkbox"]'
);

// Get the progress bar, progress text and summary elements
const progressBar = document.getElementById('progress-bar');
const progressValue = document.getElementById('progress-value');
const readinessSummary = document.getElementById('readiness-summary-text');

// Get the Reset button
const resetButton = document.getElementById('reset-button');

// Function to update progress
function updateProgress() {

    // Count the completed tasks
    let completedTasks = 0;

    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            completedTasks++;
        }
    });

    // Calculate progress percentage
    const progressWidth = (completedTasks / checkboxes.length) * 100;

    // Update progress bar
    progressBar.style.width = progressWidth + '%';

    // Update progress text
    progressValue.innerText = completedTasks + ' / ' + checkboxes.length;

    // Update readiness summary
    if (completedTasks === checkboxes.length) {
        readinessSummary.innerText = 'Your PR is ready for submission!';
    } else {
        readinessSummary.innerText = 'Your PR is not ready yet. Keep going!';
    }
}

// Detect checkbox changes
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateProgress);
});

// Function to reset the checklist
function resetPage() {

    // Uncheck all checkboxes
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    // Reset progress bar
    progressBar.style.width = '0%';

    // Reset progress text
    progressValue.innerText = '0 / ' + checkboxes.length;

    // Reset readiness summary
    readinessSummary.innerText = 'Your PR is not ready yet. Keep going!';
}

// Reset button event listener
resetButton.addEventListener('click', resetPage);
