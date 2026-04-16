const clickBtn = document.getElementById("myButton");

clickBtn.addEventListener("click", function() {
  const p = document.createElement("p");
  p.textContent = "Bonjour, vous avez cliqué sur le bouton !";
  document.body.appendChild(p);
});
