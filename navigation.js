function openPanel(panel, tab) {
  document.querySelectorAll('section')?.forEach(el => el.style = "display: none;"); // Closes all panels
  document.querySelectorAll('.active')?.forEach(el => el.classList.remove('active')); // Removes the active class from the last active tab

  const section = document.getElementById(panel);
  section.style = "display: block;"; // Opens chosen panel
  tab.classList.add('active');// Adds active class to chosen tab

  // Populate any fields that need to be set up using js
  startup(section);
}

// Load content in all the pages upon starting
document.querySelectorAll('section')?.forEach(el => startup(el));
