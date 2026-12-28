function openPanel(panel, tab) {
  document.querySelectorAll('section').style = "display: none;"; // Closes all panels
  document.querySelectorAll('.active')?.forEach(el => el.classList.remove('active')); // Removes the active class from the last active tab
  
  panel.style = "display: block;"; // Opens chosen panel
  panel.classList.add('active');// Adds active class to chosen tab
}
