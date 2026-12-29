
// Select all checklist checkboxes
const checkboxes = document.querySelectorAll(
    '.checklist-item input[type="checkbox"]'
);

// Get progress elements
const progressBar = document.getElementById('progress-bar');
const progressValue = document.getElementById('progress-value');
const readinessSummary = document.getElementById('readiness-summary-text');

// Get buttons
const resetButton = document.getElementById('reset-button');
const aiAdviceButton = document.getElementById('ai-advice-button');

// Get AI result area
const aiAdviceResult = document.getElementById('ai-advice-result');

// Function to update progress
function updateProgress() {

    let completedTasks = 0;

    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            completedTasks++;
        }
    });

    const progressWidth = (completedTasks / checkboxes.length) * 100;

    progressBar.style.width = progressWidth + '%';

    progressValue.innerText =
        completedTasks + ' / ' + checkboxes.length;

    if (completedTasks === checkboxes.length) {
        readinessSummary.innerText =
            'Your PR is ready for submission!';
    } else {
        readinessSummary.innerText =
            'Your PR is not ready yet. Keep going!';
    }
}

// Detect checkbox changes
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateProgress);
});

// Function to reset the checklist
function resetPage() {

    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    progressBar.style.width = '0%';

    progressValue.innerText = '0 / ' + checkboxes.length;

    readinessSummary.innerText =
        'Your PR is not ready yet. Keep going!';

    aiAdviceResult.innerText =
        'Your personalised PR advice will appear here.';
}

// Reset button event listener
resetButton.addEventListener('click', resetPage);


// AI PR Readiness Advisor
aiAdviceButton.addEventListener('click', async function () {

    let completedTasks = 0;
    const remainingTasks = [];

    checkboxes.forEach(checkbox => {

        const label = document.querySelector(
            `label[for="${checkbox.id}"]`
        );

        if (checkbox.checked) {
            completedTasks++;
        } else if (label) {
            remainingTasks.push(label.innerText);
        }
    });

    // Show loading message
    aiAdviceButton.disabled = true;
    aiAdviceButton.innerText = 'Getting advice...';

    aiAdviceResult.innerText =
        'Please wait while the AI prepares your advice...';

    try {

        const response = await fetch('/api/advice', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                completedTasks: completedTasks,
                totalTasks: checkboxes.length,
                remainingTasks: remainingTasks
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Unable to get AI advice.');
        }

        // Display AI response
        aiAdviceResult.innerText = data.advice;

    } catch (error) {

        aiAdviceResult.innerText =
            'Sorry, something went wrong: ' + error.message;

    } finally {

        aiAdviceButton.disabled = false;
        aiAdviceButton.innerText = 'Get AI Advice';

    }

});
