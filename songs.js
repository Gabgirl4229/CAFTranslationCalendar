const section = document.getElementById('songs');

fetch('songlist.json')
  .then(response => response.json())
  .then(data => {
    data.forEach(item => {
      const heading = document.createElement('h2');
      heading.textContent = item["es-title"];
      section.appendChild(heading);
    });
  })
  .catch(error => console.error("Error: ", error));
