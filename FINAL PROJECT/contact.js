document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // HINDI magsesend

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    alert("💗 Please fill out all fields.");
    return;
  }

  // show notification
  var notif = document.getElementById("notif");
  notif.style.display = "block";

  // clear form
  document.getElementById("contactForm").reset();

  // auto hide notif
  setTimeout(function() {
    notif.style.display = "none";
  }, 3000);
});
