// Ensure the DOM is fully loaded before running script
document.addEventListener('DOMContentLoaded', function () {
    const profilesContainer = document.getElementById('profilesContainer');   // Container to display all profiles
    const newProfileNameInput = document.getElementById('newProfileName'); // Input field for new profile name
    const addProfileBtn = document.getElementById('addProfile'); // Button to add new profile

    // Function to load all profiles from localStorage and display them
    function loadProfiles() {
        const profiles = JSON.parse(localStorage.getItem('familyProfiles') || '{}'); // Get profiles or empty object
        profilesContainer.innerHTML = ''; // Clear existing profiles from container

        // Loop through each profile and create its card
        Object.keys(profiles).forEach(profileName => {
            const profileCard = document.createElement('div'); // Create card div
            profileCard.className = 'profile-card'; // Add CSS class

            // Set inner HTML with profile name and buttons
            profileCard.innerHTML = `
                <div class="profile-name">${profileName}</div>
                <div class="profile-actions">
                    <button class="select-profile" data-profile="${profileName}">Select</button>
                    <button class="delete delete-profile" data-profile="${profileName}">Delete</button>
                </div>
            `;
            profilesContainer.appendChild(profileCard);  // Append card to container
        });

        // Add event listeners for all "Select" buttons
        document.querySelectorAll('.select-profile').forEach(btn => {
            btn.addEventListener('click', () => {
                const profileName = btn.dataset.profile;  // Get selected profile name
                sessionStorage.setItem('selectedProfile', profileName);  // Save to sessionStorage
                window.location.href = 'page3.html';  // Navigate to tree page
            });
        });

        // Add event listeners for all "Delete" buttons
        document.querySelectorAll('.delete-profile').forEach(btn => {
            btn.addEventListener('click', () => {
                const profileName = btn.dataset.profile; // Get profile name to delete
                if (confirm(`Are you sure you want to delete the "${profileName}" family profile?`)) {
                    const profiles = JSON.parse(localStorage.getItem('familyProfiles') || '{}'); // Load profiles
                    delete profiles[profileName];  // Remove selected profile
                    localStorage.setItem('familyProfiles', JSON.stringify(profiles)); // Save updated profiles
                    loadProfiles();  // Reload profile list after deletion
                }
            });
        });
    }

    // Add new profile when user clicks "Add Profile" button
    addProfileBtn.addEventListener('click', () => {
        const profileName = newProfileNameInput.value.trim(); // Get input value and trim whitespace
        if (!profileName) { // Validate empty input
            alert('Please enter a family name');
            return;
        }
        const profiles = JSON.parse(localStorage.getItem('familyProfiles') || '{}'); // Load existing profiles
        if (profiles[profileName]) { // Check if profile already exists
            alert('Profile name already exists');
            return;
        }

        // Add new profile object
        profiles[profileName] = { people: [], relationships: [] };
        localStorage.setItem('familyProfiles', JSON.stringify(profiles)); // Save updated profiles
        newProfileNameInput.value = '';  // Clear input field
        loadProfiles();  // Reload profiles to show new one
    });

    loadProfiles(); // Initial call to display profiles when page loads
});