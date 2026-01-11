let myForm = document.getElementById("myForm");

myForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let error = document.getElementById("error");

  let errors = "";  

  if (name == "") {
    errors += "• Name is required<br>";
  }

  if (email == "") {
    errors += "• Email is required<br>";
  }

  if (message == "") {
    errors += "• Message is required<br>";
  }

  if (errors != "") {
    error.innerHTML = errors; 
  } else {
    error.innerHTML = "";
    alert("Message sent successfully!");
    myForm.reset();
  }
});
