function welcome(button) {
  alert("Welcome to Syria Explorer!");
  button.innerHTML = "Welcome!";
}

function toggleInfo(id, button) {
  let info = document.getElementById(id);

  if (info.style.display === "none") {
    info.style.display = "block";
    button.innerHTML = "عرض أقل";
  } else {
    info.style.display = "none";
    button.innerHTML = "اكتشف المزيد";
  }
}

let contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("تم إرسال رسالتك بنجاح!");
    contactForm.reset();
  });
}
