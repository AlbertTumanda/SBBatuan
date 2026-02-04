const btn = document.getElementById("btn");

btn.addEventListener("click", function () {
    title.textContent = "You clicked the button!";
     title.style.color = "blue";
    title.style.fontSize = "40px";
    alert("you clicked me")

});

function toggleMenu() {
  document.getElementById("navbar").classList.toggle("active");
}

function toggleDropdown(event) {
  event.preventDefault();
  event.target.parentElement.classList.toggle("active");
}

function showContent(sectionId) {
  const sections = document.querySelectorAll('.content');

  sections.forEach(section => {
    section.classList.remove('active');
  });

  document.getElementById(sectionId).classList.add('active');
}

function loadImage() {
  document.getElementById("imageContainer").innerHTML =
    '<img src="gavel.jpg" alt="Batuan Image" style="width:100%; height:auto;">';
}


 