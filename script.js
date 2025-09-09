document.addEventListener("DOMContentLoaded", () => {
    
    const form = document.getElementById("registrationForm");
    const feedback = document.getElementById("feedback");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault(); 

            
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const contact = document.getElementById("contact").value.trim();

          
            if (!name || !email || !contact) {
                alert(" Please fill all required fields!");
                return;
            }

       
            const confirmed = confirm("Do you want to submit the form?");
            if (!confirmed) {
                alert(" Form submission cancelled.");
                return;
            }

            
            let customMsg = prompt(
                "Enter a custom thank-you message:",
                " Thank you for registering!"
            );
            if (!customMsg || customMsg.trim() === "") {
                customMsg = "Form submitted successfully!";
            }

            feedback.innerText = customMsg;
            feedback.classList.add("text-success", "fw-bold");
        });
    }

    
    const removeBtn = document.getElementById("removeBtn");
    const patientIdInput = document.getElementById("patientId");
    const removeFeedback = document.getElementById("removeFeedback");

    if (removeBtn && patientIdInput && removeFeedback) {
        removeBtn.addEventListener("click", () => {
            const patientId = patientIdInput.value.trim();

            if (!patientId) {
                alert(" Please enter a Patient ID.");
                return;
            }

            const confirmed = confirm(`Are you sure you want to remove Patient ID: ${patientId}?`);

            if (confirmed) {
                removeFeedback.innerText = ` Patient with ID ${patientId} has been removed successfully.`;
                removeFeedback.classList.remove("text-danger");
                removeFeedback.classList.add("text-success", "fw-bold");
            } else {
                removeFeedback.innerText = " Removal cancelled.";
                removeFeedback.classList.remove("text-success");
                removeFeedback.classList.add("text-danger", "fw-bold");
            }
        });
    }

    
    const searchBtn = document.getElementById("searchBtn");
    const searchPatientId = document.getElementById("searchPatientId");
    const searchName = document.getElementById("searchName");
    const searchFeedback = document.getElementById("searchFeedback");

    if (searchBtn && searchPatientId && searchName && searchFeedback) {
        searchBtn.addEventListener("click", () => {
            const patientId = searchPatientId.value.trim();
            const name = searchName.value.trim();

            if (!patientId && !name) {
                alert(" Please enter Patient ID or Name to search.");
                return;
            }

            
            const found = Math.random() > 0.5; 

            if (found) {
                searchFeedback.innerText = ` Patient found: ${name || "Unknown Name"} (ID: ${patientId || "Unknown ID"})`;
                searchFeedback.classList.remove("text-danger");
                searchFeedback.classList.add("text-success", "fw-bold");
            } else {
                searchFeedback.innerText = ` No patient found with ID: ${patientId || "N/A"} or Name: ${name || "N/A"}`;
                searchFeedback.classList.remove("text-success");
                searchFeedback.classList.add("text-danger", "fw-bold");
            }
        });
    }
});
