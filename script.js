// Navigation Function
function showPage(pageId) {
    var sections = document.querySelectorAll(".section");
    sections.forEach(function(section) {
        section.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

// Home Welcome Alert
function welcomeMsg() {
    alert("Welcome to Suva School 🎓✨");
}

// About Hover Effect
function changeText(element) {
    element.innerHTML = "🌟 We focus on Excellence, Discipline & Success!";
}

function resetText(element) {
    element.innerHTML = 
    "Suva School provides quality education with discipline and values.";
}

// Academics Theme Change
function changeBackground() {
    document.body.style.background =
    "linear-gradient(135deg, #ff512f, #dd2476)";
}

// Contact Form Greeting
function greetUser() {
    var name = document.getElementById("name").value;

    if(name === "") {
        alert("Please enter your name");
    } else {
        document.getElementById("output").innerHTML =
        "Thank you " + name + 
        " for contacting Suva School 🎉";
    }
}
