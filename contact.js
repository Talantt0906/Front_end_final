//contact//
document.addEventListener('DOMContentLoaded', function() {
   
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const alertContainer = document.getElementById('alert-container');

    
    function isValidEmail(email) {
        
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    
    function validateField(input, feedbackId, message) {
        const feedback = document.getElementById(feedbackId);
        input.classList.remove('is-invalid'); 

        if (!input.value.trim()) {
            
            input.classList.add('is-invalid');
            feedback.textContent = message;
            return false;
        } else if (input.id === 'email' && !isValidEmail(input.value)) {
            
            input.classList.add('is-invalid');
            feedback.textContent = 'Please enter a valid email format (e.g., name@domain.com).';
            return false;
        } else {
            
            return true;
        }
    }

    
    form.addEventListener('submit', function(event) {
        event.preventDefault(); 
        alertContainer.innerHTML = ''; 

        
        const isNameValid = validateField(nameInput, 'name-feedback', 'Please enter your full name.');
        const isEmailValid = validateField(emailInput, 'email-feedback', 'Please enter your email address.');

        if (isNameValid && isEmailValid) {
            
            alertContainer.innerHTML = `
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    Thank you! Your message has been sent successfully. (Form submitted via JS validation)
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
            
            form.reset(); 
            
            nameInput.classList.remove('is-invalid');
            emailInput.classList.remove('is-invalid');

        } else {
            
            alertContainer.innerHTML = `
                <div class="alert alert-danger alert-dismissible fade show" role="alert">
                    Please correct the highlighted fields and try again.
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
        }
    });
});