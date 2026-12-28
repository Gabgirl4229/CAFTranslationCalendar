const section = document.getElementById('songs');

function getSong(song) {
  // Clear the area before doing anything
  section.replaceChildren();
  
  // Create Spanish title and English subtitle
  const esName = document.createElement('h2');
  esName.textContent = song["es-name"];
  const enName = document.createElement('h3');
  
  enName.textContent = song["en-name"];

  // Add everything to the section
  section.appendChild(esName);
  section.appendChild(enName);
}

function startup() {
  // Clear the area before doing anything
  section.replaceChildren();
  
  // Get the JSON file
  fetch('songlist.json')
    .then(response => response.json())
    .then(data => {
      data.forEach(item => {
        // Display a list of all the Spanish song titles as clickable links (WIP)
        const heading = document.createElement('h2');
        heading.textContent = item["es-name"];
        section.appendChild(heading);
      })
    })
    .catch(error => console.error("Error: ", error));
}

startup()
