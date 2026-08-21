// Select the menu button
const menuIcon = document.getElementById("menu-icon");

// Select the navigation links
const navLinks = document.querySelector(".nav-links");

// Open and close the menu
menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    // Change icon between ☰ and ✕
    if (navLinks.classList.contains("active")) {
        menuIcon.textContent = "✕";
        menuIcon.setAttribute("aria-label", "Close menu");
    } else {
        menuIcon.textContent = "☰";
        menuIcon.setAttribute("aria-label", "Open menu");
    }
});


// Close the mobile menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuIcon.textContent = "☰";
        menuIcon.setAttribute("aria-label", "Open menu");
    });
});




function showMessage() {
    alert("Welcome to my portfolio website!");
}

//Smooth scrolling
document.querySelectorAll('a').forEach(link => {

    link.addEventlistener('click',function(e){
          if(this.hash !== ""){
              e.preventDefault();


    document.querySelector(this.hash)
            .scrollIntoView({
                behavior:"smooth"
            });          
          }
    });
});

