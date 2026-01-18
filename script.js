/*HAMBURGER*/
function toggleMenu() {
  var sidebar = document.getElementById("sidebar");

  if (sidebar.classList.contains("open")) {
    sidebar.classList.remove("open");
  } else {
    sidebar.classList.add("open");
  }
}



/*RECIPE*/
var buttons = document.getElementsByClassName("recipe-btn");

for (var i = 0; i < buttons.length; i++) {
  buttons[i].onclick = function () {

    var recipe = this.getAttribute("data-recipe");
    var message = "";

    if (recipe === "adobo") {
      message =
        "Chicken Adobo\n\n" +
        "Ingredients:\n" +
        "- Chicken\n- Soy Sauce\n- Vinegar\n- Garlic\n- Bay Leaf\n\n" +
        "Steps:\n" +
        "1. Marinate chicken\n" +
        "2. Simmer ingredients\n" +
        "3. Reduce sauce";
    }

    else if (recipe === "sinigang") {
      message =
        "Sinigang\n\n" +
        "Ingredients:\n" +
        "- Pork\n- Tamarind\n- Vegetables\n\n" +
        "Steps:\n" +
        "1. Boil pork\n" +
        "2. Add tamarind\n" +
        "3. Add vegetables";
    }


    else if (recipe === "paksiw") {
      message =
        "Paksiw na Isda\n\n" +
        "Ingredients:\n" +
        "- Fish\n- Vinegar\n- Garlic\n- Bay Leaf\n\n" +
        "Steps:\n" +
        "1. Simmer fish in vinegar\n" +
        "2. Add garlic and bay leaf\n" +
        "3. Cook until tender";
    }

    alert(message);
  };
}

var slides = document.querySelectorAll(".recipe");
var currentSlide = 0;

var leftArrow = document.querySelector(".arrow.left");
var rightArrow = document.querySelector(".arrow.right");

leftArrow.onclick = function () {
  slides[currentSlide].classList.remove("active"); 
  currentSlide = currentSlide - 1; 
  if (currentSlide < 0) { 
    currentSlide = slides.length - 1; 
  }
  slides[currentSlide].classList.add("active"); 
};

rightArrow.onclick = function () {
  slides[currentSlide].classList.remove("active"); 
  currentSlide = currentSlide + 1; 
  if (currentSlide >= slides.length) { 
    currentSlide = 0; 
  }
  slides[currentSlide].classList.add("active"); 
};

