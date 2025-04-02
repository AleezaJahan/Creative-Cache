document.addEventListener('DOMContentLoaded', () => {
    // Get tutorial elements
    const tutorialBtn = document.getElementById('tutorialBtn');
    const tutorialModal = document.getElementById('tutorialModal');
    const closeTutorialModal = document.getElementById('closeTutorialModal');
    const tutorialWrapper = tutorialBtn.parentElement;

    if (!tutorialBtn || !tutorialModal || !closeTutorialModal) {
        console.error('Tutorial elements not found!');
        return;
    }

    // Show tutorial modal when clicking the help icon wrapper
    tutorialWrapper.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent any default behavior
        e.stopPropagation(); // Prevent event bubbling
        tutorialModal.style.display = 'block';
        console.log('Tutorial modal opened');
    });

    // Close tutorial modal when clicking the X button
    closeTutorialModal.addEventListener('click', () => {
        tutorialModal.style.display = 'none';
        console.log('Tutorial modal closed via X button');
    });

    // Close tutorial modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === tutorialModal) {
            tutorialModal.style.display = 'none';
            console.log('Tutorial modal closed via outside click');
        }
    });

    // Add hover effects for tutorial button
    tutorialWrapper.addEventListener('mouseover', () => {
        tutorialBtn.src = '2212_ui_assets/settings/help_down.png';
    });
    
    tutorialWrapper.addEventListener('mouseout', () => {
        tutorialBtn.src = '2212_ui_assets/settings/help.png';
    });
});

