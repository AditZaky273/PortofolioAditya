document.addEventListener('DOMContentLoaded', function() {
    // Get the modal element
    const modal = document.getElementById('projectModal');

    // Get the elements inside the modal
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');

    // Get all the "Lihat Detail" buttons
    const modalButtons = document.querySelectorAll('.open-modal-btn');

    // Get the close button
    const closeBtn = document.querySelector('.close-btn');

    // Function to open the modal and populate it with data
    function openModal(e) {
        // Get the project item that contains the clicked button
        const projectItem = e.target.closest('.project-item');

        // Get the data from the data-* attributes
        const imgSrc = projectItem.getAttribute('data-img');
        const title = projectItem.getAttribute('data-title');
        const desc = projectItem.getAttribute('data-desc');

        // Populate the modal with the data
        modalImg.src = imgSrc;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;

        // Display the modal
        modal.style.display = 'block';
    }

    // Function to close the modal
    function closeModal() {
        modal.style.display = 'none';
    }

    // Add click event listener to all "Lihat Detail" buttons
    modalButtons.forEach(button => {
        button.addEventListener('click', openModal);
    });

    // Add click event listener to the close button
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Add click event listener to the window to close the modal if the user clicks outside the content
    window.addEventListener('click', function(e) {
        if (e.target == modal) {
            closeModal();
        }
    });

    // Also close on escape key press
    window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
});
