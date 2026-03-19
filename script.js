
window.addEventListener("scroll", function () {
    const skills = document.querySelector(".skills");
    const skillsTop = skills.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (skillsTop < windowHeight) {
        document.querySelector(".html").style.width = "85%";
        document.querySelector(".css").style.width = "75%";
        document.querySelector(".js").style.width = "65%";
    }
});


document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        document.getElementById("formMessage").innerText =
            "Please fill in all fields.";
    } else {
        document.getElementById("formMessage").innerText =
            "Message sent successfully!";
        this.reset();
    }
});


function reveal(sectionClass) {
    const section = document.querySelector(sectionClass);
    if (!section) return;

    const windowHeight = window.innerHeight;
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < windowHeight - 100) {
        section.classList.add("show");
    }
}


function revealProjects() {
    const projects = document.querySelectorAll(".project-card");
    const windowHeight = window.innerHeight;

    projects.forEach((project, index) => {
        const projectTop = project.getBoundingClientRect().top;

        if (projectTop < windowHeight - 100) {
            setTimeout(() => {
                project.classList.add("show");
            }, index * 200); 
        }
    });
}


window.addEventListener("scroll", function() {
    reveal(".ME");
    reveal(".about");
    reveal(".skills");  
    reveal(".contact"); 
    revealProjects();
});

window.addEventListener("load", function() {
    reveal(".ME");
    revealProjects();
});
