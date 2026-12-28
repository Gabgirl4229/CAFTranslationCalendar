const section = document.getElementById('songs');
console.log("Section name: ", section);

fetch('songlist.json')
  .then(response => response.json())
  .then(data => {
    data.forEach(item => {
      console.log('item["es-title"]');
      const heading = document.createElement('h2');
      heading.textContent = item["es-title"];
      section.appendChild(heading);
    })
  })
  .catch(error => console.error("Error: ", error));
