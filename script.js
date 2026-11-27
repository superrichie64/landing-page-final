emailjs.init("W9sFUPvO3_fV7YAUu");

const form = document.getElementById("retreatForm");
const status = document.getElementById("status");

form.addEventListener("submit", function(event){

event.preventDefault();

emailjs.sendForm(
"service_6k8vryn",
"template_o3rzqho",
this
)

.then(() => {

status.textContent =
"Thank you. A real person will reply shortly.";

status.style.color = "#8df39b";

form.reset();

})

.catch(() => {

status.textContent =
"Something went wrong. Please try again.";

status.style.color = "#ff6b6b";

});

});