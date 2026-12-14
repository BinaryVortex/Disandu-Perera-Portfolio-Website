/**
 * Contact form uses EmailJS. Messages go to YOUR EmailJS template "To" address.
 *
 * If you forked this repo, replace the three IDs below with values from YOUR account:
 * https://dashboard.emailjs.com/
 *
 * Quick setup (~5 min):
 * 1. Sign up / log in at emailjs.com
 * 2. Email Services → Add service → Gmail → connect disandup1@gmail.com
 * 3. Email Templates → Create → set "To email" to disandup1@gmail.com (or {{to_email}})
 *    Use variables in body: {{from_name}}, {{from_email}}, {{subject}}, {{message}}, {{reply_to}}
 * 4. Account → API Keys → copy Public Key
 * 5. Paste Service ID, Template ID, and Public Key below
 */

/** Inbox for portfolio contact messages */
const CONTACT_TO_EMAIL = "disandup1@gmail.com";

const EMAILJS_PUBLIC_KEY = "lMqm3oiwoSkRaQV7H";
const EMAILJS_SERVICE_ID = "service_o1kouov";
const EMAILJS_TEMPLATE_ID = "template_nz5kcij";

function emailJsIsConfigured() {
    const placeholders = /^PASTE_YOUR_/i;
    return (
        EMAILJS_PUBLIC_KEY &&
        EMAILJS_SERVICE_ID &&
        EMAILJS_TEMPLATE_ID &&
        !placeholders.test(EMAILJS_PUBLIC_KEY) &&
        !placeholders.test(EMAILJS_SERVICE_ID) &&
        !placeholders.test(EMAILJS_TEMPLATE_ID)
    );
}

function initContactForm() {
    if (typeof emailjs === "undefined") {
        console.error("EmailJS failed to load. Check your internet connection.");
        return;
    }

    if (emailJsIsConfigured()) {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        sendMail(event);
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initContactForm);
} else {
    initContactForm();
}

function sendMail(event) {
    if (event) event.preventDefault();

    if (!emailJsIsConfigured()) {
        Swal.fire({
            icon: "info",
            title: "Email not set up yet",
            html:
                "Open <strong>email.js</strong> and paste your EmailJS <strong>Public Key</strong>, " +
                "<strong>Service ID</strong>, and <strong>Template ID</strong> (see comments at the top of the file). " +
                `Set the template &quot;To&quot; to <strong>${CONTACT_TO_EMAIL}</strong>.`,
            confirmButtonColor: "#3b82f6",
        });
        return;
    }

    const name = document.getElementById("nameInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const subject = document.getElementById("subjectInput").value.trim();
    const message = document.getElementById("messageInput").value.trim();
    const submitBtn = document.getElementById("contact-submit");

    if (!name || !email || !subject || !message) {
        Swal.fire({
            icon: "warning",
            title: "Oops!",
            text: "Please fill all the fields before sending.",
            confirmButtonColor: "#ff5733",
        });
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Email!",
            text: "Please enter a valid email address.",
            confirmButtonColor: "#ff5733",
        });
        return;
    }

    if (typeof emailjs === "undefined") {
        Swal.fire({
            icon: "error",
            title: "Email unavailable",
            text: "EmailJS did not load. Open the site over HTTPS (not as a local file) and check your connection.",
            confirmButtonColor: "#ff5733",
        });
        return;
    }

    const params = {
        to_email: CONTACT_TO_EMAIL,
        from_name: name,
        from_email: email,
        user_name: name,
        user_email: email,
        name: name,
        email: email,
        subject: subject,
        message: message,
        user_message: message,
        reply_to: email,
    };

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
    }

    emailjs
        .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, EMAILJS_PUBLIC_KEY)
        .then(() => {
            Swal.fire({
                icon: "success",
                title: "Sent!",
                text: "Thanks for reaching out! Your message was sent successfully — I'll get back to you soon.",
                confirmButtonColor: "#28a745",
            });

            document.getElementById("nameInput").value = "";
            document.getElementById("emailInput").value = "";
            document.getElementById("subjectInput").value = "";
            document.getElementById("messageInput").value = "";
        })
        .catch((error) => {
            const detail = error?.text || error?.message || "";
            Swal.fire({
                icon: "error",
                title: "Could not send",
                text: detail
                    ? `Email service error: ${detail}`
                    : "Something went wrong. Check EmailJS settings or try again later.",
                confirmButtonColor: "#ff5733",
            });
            console.error("Email send error:", error);
        })
        .finally(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send";
            }
        });
}