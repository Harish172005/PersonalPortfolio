const roles = [
  "Full Stack Developer",
  "Quick Learner",
  "Problem Solver",
];

let roleIndex = 0;
const roleElement = document.getElementById("animated-role");

function showRole() {
  roleElement.textContent = roles[roleIndex];
  roleIndex = (roleIndex + 1) % roles.length;
}

showRole();
setInterval(showRole, 3000);

// Optional: Handle Contact Form submission (dummy)
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for reaching out! I will get back to you soon.");
  contactForm.reset();
});
document.addEventListener("DOMContentLoaded", () => {
  const btnTech = document.getElementById("btnTech");
  const btnSoft = document.getElementById("btnSoft");
  const techSkills = document.getElementById("technicalSkills");
  const softSkills = document.getElementById("softSkills");

  btnTech.addEventListener("click", () => {
    techSkills.classList.remove("d-none");
    softSkills.classList.add("d-none");
    btnTech.classList.add("active");
    btnSoft.classList.remove("active");
  });

  btnSoft.addEventListener("click", () => {
    softSkills.classList.remove("d-none");
    techSkills.classList.add("d-none");
    btnSoft.classList.add("active");
    btnTech.classList.remove("active");
  });
});
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    document.getElementById('scroll-progress').style.width = scrollPercent + '%';
  });
  
 document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetID = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetID);
    if (!targetSection) return;

    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
});







