let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

navbar.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        menu.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});

const roleText = document.querySelector('.multiple-text');
const roles = ['Web Developer', 'Backend Developer', 'Frontend Developer', 'App Developer'];
let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = true;

function typeRole() {
    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    roleText.textContent = currentRole.slice(0, characterIndex);

    if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        setTimeout(typeRole, 1200);
        return;
    }

    if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeRole, deleting ? 55 : 105);
}

setTimeout(typeRole, 1200);