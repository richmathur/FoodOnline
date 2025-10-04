function validate() {
     localStorage.clear();
  var value = document.getElementById("email_phone").value;
  var spanid = document.getElementById("error");

  var regex = new RegExp(
    "^([a-zA-Z0-9_.-])+@(([a-zA-Z0-9-])+.)+([a-zA-Z0-9]{2,4})|(^[0-9]{10})+$"
  );

  if (value) {
    if (!regex.test(value)) {
      spanid.textContent = "Please enter valid email address or phone number.";
    } else {
      spanid.textContent = "";
      localStorage.setItem("userEmail", value);
      console.log("Login values saved to local storage.");
      sidebar = document.getElementById("offcanvasExample");
      const offcanvasInstance = bootstrap.Offcanvas.getInstance(sidebar);
      offcanvasInstance.hide();
      document.getElementById("email_phone").value = "";
      checkLoginStatus();
    }
  } else {
    spanid.textContent = "This field is required";
  }
}
checkLoginStatus = () => {
  var signbtn = document.getElementById("sign-in-btn");
  const userEmail = localStorage.getItem("userEmail");
  console.log(userEmail);
  if (userEmail) {
    console.log("User is logged in:", userEmail);
    signbtn.textContent = "Hello, " + userEmail;
    signbtn.disabled = true; // Disable the button after login
  } else {
    console.log("User is not logged in.");
    signbtn.textContent = "Sign in";
    signbtn.disabled = false; // Enable the button if not logged in
  }
};
registerUser = () => {
    localStorage.clear();
  const myForm = document.getElementById("registerForm");
  const userEmail = myForm.elements["firstName"].value;
  localStorage.setItem("userEmail", userEmail);
  console.log("Login values saved to local storage." + userEmail);
  myForm.reset(); // Clear the form fields

alert("Registration successful! You can now log in with your name.");
  
  window.location.href = "index.html";
  
};
// slider
const slider = document.querySelector('.slider');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const slides = document.querySelectorAll('.slide');

let currentIndex = 0;
const totalSlides = slides.length;

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateSliderPosition();
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateSliderPosition();
});

function updateSliderPosition() {
  const offset = -currentIndex * 100;
  slider.style.transform = `translateX(${offset}%)`;
}

//end slider


