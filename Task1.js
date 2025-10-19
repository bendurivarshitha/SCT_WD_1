// JavaScript can be used for additional interactivity if needed

// Example: Changing navbar background color on scroll
window.onscroll = function() {
    const navbar = document.querySelector('.navbar');
    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
        navbar.style.backgroundColor = "#444";
    } else {
        navbar.style.backgroundColor = "#333";
    }
};