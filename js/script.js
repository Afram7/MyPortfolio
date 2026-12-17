const MAX_NAME_LENGTH = 50
const MAX_EMAIL_LENGTH = 100
const MAX_PHONE_NUMBER_LENGTH = 20
const MAX_SUBJECT_LENGTH = 50
const MAX_MESSAGE_LENGTH = 5000

const MIN_NAME_LENGTH = 2
const MIN_EMAIL_LENGTH = 5
const MIN_PHONE_NUMBER_LENGTH = 4
const MIN_SUBJECT_LENGTH = 2
const MIN_MESSAGE_LENGTH = 2


// toggle icon navbar
let menuIcon = document.querySelector("#menu-icon")
let navbar = document.querySelector(".navbar")

menuIcon.onclick = () => {
    menuIcon.classList.toggle("bx-x")
    navbar.classList.toggle("active")
}


// scroll sections
let sections = document.querySelectorAll("section")
let navLinks = document.querySelectorAll("header nav a")

window.onscroll = () => {
    let top = window.scrollY

    sections.forEach(section => {
        let offset = section.offsetTop - 80
        let height = section.offsetHeight
        let id = section.getAttribute("id")

        //active navbar link for the section at the top of the screen
        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => link.classList.remove("active"))
            document.querySelector("header nav a[href*=" + id + "]").classList.add("active")
        }

        //reveal a section as soon as it comes into view, and keep it visible
        if (section.offsetTop < top + window.innerHeight * 0.85) {
            section.classList.add("show-animate")
        }
    })

    // sticky header
    let header = document.querySelector("header")
    header.classList.toggle("sticky", top > 100)

    // remove toggle icon and navbar when click navbar links (scroll)
    menuIcon.classList.remove("bx-x")
    navbar.classList.remove("active")

    //reveal footer once it comes into view
    let footer = document.querySelector("footer")
    if (footer.offsetTop < top + window.innerHeight) {
        footer.classList.add("show-animate")
    }
}

//reveal whatever is already on screen when the page loads
window.onscroll()

//EmailJS function to send the message via email
function sendEmail(form) {
    const submitButton = document.getElementById("send-button");
    submitButton.innerText = "Sending...";

    const serviceID = "service_d3xft8g";
    const templateID = "template_j6qhgkw";

    emailjs.sendForm(serviceID, templateID, form)
    .then(() => {
        form.reset()
        submitButton.innerText = "Send";
        alert("Your message has been sent!");
    }, (err) => {
        submitButton.innerText = "Send";
        alert("Error, try again later!");
    });
}

//limitations
document.getElementById("name").addEventListener("input", function(e) {
    if (this.value.length > MAX_NAME_LENGTH) {
        this.value = this.value.slice(0, MAX_NAME_LENGTH)
    }
})

document.getElementById("name").addEventListener("input", function (e) {
    // allow letters from any language (å, ä, ö, é...), spaces, hyphens and apostrophes
    e.target.value = e.target.value.replace(/[^\p{L}\s'-]/gu, "");
});

document.getElementById("email").addEventListener("input", function(e) {
    if (this.value.length > MAX_EMAIL_LENGTH) {
        this.value = this.value.slice(0, MAX_EMAIL_LENGTH)
    }
})

document.getElementById("phone-number").addEventListener("input", function(e) {
    // allow only phone characters: digits, +, spaces, dashes and brackets
    this.value = this.value.replace(/[^0-9+\-\s()]/g, "")
    if (this.value.length > MAX_PHONE_NUMBER_LENGTH) {
        this.value = this.value.slice(0, MAX_PHONE_NUMBER_LENGTH)
    }
})

document.getElementById("subject").addEventListener("input", function(e) {
    if (this.value.length > MAX_SUBJECT_LENGTH) {
        this.value = this.value.slice(0, MAX_SUBJECT_LENGTH)
    }
})

document.getElementById("message").addEventListener("input", function(e) {
    if (this.value.length > MAX_MESSAGE_LENGTH) {
        this.value = this.value.slice(0, MAX_MESSAGE_LENGTH)
    }
})

//validations
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
}

function isValidInformation(params) {
    if (params.name.trim().length < MIN_NAME_LENGTH || params.name.trim() === "") {
        alert("Name must be at least " + MIN_NAME_LENGTH + " characters long.")
        return false
    }

    if (params.email.trim().length < MIN_EMAIL_LENGTH || !isValidEmail(params.email)|| params.email.trim() === "") {
        alert("Please enter a valid email address.")
        return false
    }

    if (params.phoneNumber.trim().length < MIN_PHONE_NUMBER_LENGTH || params.phoneNumber.trim() === "") {
        alert("Phone number must be between " + MIN_PHONE_NUMBER_LENGTH + " and " + MAX_PHONE_NUMBER_LENGTH + " characters long.")
        return false
    }

    if (params.subject.trim().length < MIN_SUBJECT_LENGTH || params.subject.trim() === "") {
        alert("Subject must be at least " + MIN_SUBJECT_LENGTH + " characters long.")
        return false
    }

    if (params.message.trim().length < MIN_MESSAGE_LENGTH || params.message.trim() === "") {
        alert("Message must be at least " + MIN_MESSAGE_LENGTH + " characters long.")
        return false
    }

    return true
}

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault()

    let params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phoneNumber: document.getElementById("phone-number").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    }

    if (isValidInformation(params)) {
        sendEmail(this)
    }
})

//automatically update the year in the footer
const currentYear = new Date().getFullYear();
document.getElementById("year").textContent = currentYear;