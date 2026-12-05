
// =================================
// STREAMPRO WEBSITE JAVASCRIPT
// =================================

console.log("StreamPro website loaded successfully!");


// =================================
// PRICING PAGE - MONTHLY/YEARLY TOGGLE
// =================================

const billingButtons = document.querySelectorAll(".billing-btn");

const planPrices = document.querySelectorAll(".plan-price");

const billingNotes = document.querySelectorAll(".billing-note");

billingButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Get selected billing type
        const billingType = this.dataset.billing;

        // Update active button
        billingButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        // Update pricing
        planPrices.forEach((price, index) => {

            if (billingType === "monthly") {

                price.textContent = Number(
                    price.dataset.monthly
                ).toLocaleString("en-IN");

                billingNotes[index].textContent = "Billed monthly";

            } else {

                price.textContent = Number(
                    price.dataset.yearly
                ).toLocaleString("en-IN");

                billingNotes[index].textContent =
                    "Billed annually (2 months free)";

            }

        });

        // Update billing period
        document.querySelectorAll(".price-period").forEach(period => {

            period.textContent =
                billingType === "monthly" ? "/ month" : "/ year";

        });

    });

});


// =================================
// CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        // Prevent page refresh
        event.preventDefault();

        // Get input values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const feedback = document.getElementById("formFeedback");

        // Reset previous feedback
        feedback.className = "form-feedback";
        feedback.textContent = "";

        // Check empty fields
        if (!name || !email || !subject || !message) {

            feedback.textContent = "Please fill in all the fields.";
            feedback.classList.add("error");

            return;
        }

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            feedback.textContent = "Please enter a valid email address.";
            feedback.classList.add("error");

            return;
        }

        // Display success message
        feedback.textContent =
            "Thank you, " + name + "! Your form has been validated successfully.";

        feedback.classList.add("success");

        // Reset form
        contactForm.reset();

    });

}
