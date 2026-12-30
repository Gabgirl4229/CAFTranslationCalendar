function startup(section) {

  if (section.id == "schedule") {
    const volunteers = ["   ", "Annie", "Danisha", "Gabriella", "Ismael", "Karen", "Victoria", "Zamir"];
    
    // Find all instances of dropdown
    document.querySelectorAll('select')?.forEach(el => {
      // Create option children
      for (let i = 0; i <= 7; i++) {
        el.replaceChildren();
        const option = document.createElement('option');
        option.value = `${i}`;
        option.textContent = volunteers[i];
        el.appendChild(option);
      }
    });
  }
  
  if (section.id == "songs") {
    // Clear the area before doing anything
      section.replaceChildren();
      
      // Get the JSON file
      fetch('songlist.json')
        .then(response => response.json())
        .then(data => {
          data.forEach(item => {
            // Create a button wrapped inside a header style
            const heading = document.createElement('h2');
            const button = document.createElement('button');
    
            // Give the button attributes like class and text
            button.type = 'button';
            button.className = 'songtitle';
            button.textContent = item["es-name"];
            
            // Give the button its onclick command
            button.addEventListener('click', () => {getSong(item)});
    
            // Add this thing to the list
            heading.appendChild(button);
            section.appendChild(heading);
          })
        })
        .catch(error => console.error("Error: ", error));
  }
  
}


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
