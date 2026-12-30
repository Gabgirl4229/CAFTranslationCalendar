const section = document.getElementById('songs');

function getSong(song) {
  // Clear the area before doing anything
  section.replaceChildren();
  
  // Create Spanish title and English subtitle
  const esName = document.createElement('h2');
  esName.textContent = song["es-name"];
  const enName = document.createElement('h3');
  enName.textContent = song["en-name"];

  // Create English lyrics
  const div = document.createElement('div');
  div.className = 'song';
  const lines = song["en-lines"]
    .map(line => `<p>${line}</p>`)
    .join('');
  div.innerHTML = lines;

  // Add everything to the section
  section.appendChild(esName);
  section.appendChild(enName);
  section.appendChild(div);
}

function startup(section) {

  if (section.id == "schedule") {
    const volunteers = ["   ", "Annie", "Danisha", "Gabriella", "Ismael", "Karen", "Victoria", "Zamir"];
    
    // Find all instances of dropdown
    document.querySelectorAll('select')?.forEach(el => {
      // Create option children
      for (let i = 0; i <= 7; i++) {
        const option = document.createElmeent('option');
        option.value = '${i}';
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
