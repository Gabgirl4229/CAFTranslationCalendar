const section = document.getElementById('songs');

fetch('songlist.json')
  .then(response => response.json())
  .then(data => {
    data.forEach(item => {
      console.log(item["es-name"]);
      const heading = document.createElement('h2');
      heading.textContent = item["es-name"];
      section.appendChild(heading);
    })
  })
  .catch(error => console.error("Error: ", error));
