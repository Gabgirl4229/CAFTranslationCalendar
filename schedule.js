for (let i = 1; i <= 45; i++) {
  // any volunteers who have already locked in their choice should appear on the site
  service = document.getElementById(`${i}`);
  console.log(service);
  console.log(service.id);
  console.log(service.value);

  // if volunteers want to change their schedule after, the changes will show as tentative and admin permission will be needed to lock it in
  service.addEventListener('change', (event) => {
    const volunteer = event.target.value;
    console.log(volunteer);
    

    //if (volunteer != 0) {
      service.style.backgroundColor = beige;
      // change color of drop down menu to yellow
      // require admin password to lock in choice
    //}
  });
}
