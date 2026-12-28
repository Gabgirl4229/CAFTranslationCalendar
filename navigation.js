function openPanel(panel, tab) {
  document.querySelectorAll('section')?.forEach(el => el.style = "display: none;"); // Closes all panels
  document.querySelectorAll('.active')?.forEach(el => el.classList.remove('active')); // Removes the active class from the last active tab

  //const section = document.getElementById(panel);
  //console.log(section);
  //section.style = "display: block;"; // Opens chosen panel
  //section.classList.add('active');// Adds active class to chosen tab
}
