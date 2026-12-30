function getSong(song) {
  const section = document.getElementById('songs');
  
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
