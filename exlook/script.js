
// Hamburger Menu
document.getElementById('hamburger').addEventListener('click', function() {
  document.getElementById('nav-menu').classList.toggle('active');
});

// Hero Color Changer
function changeHeroColor(color) {
  document.querySelector('.hero').style.backgroundColor = color;
  document.querySelector('.hero').dataset.color = color;
}