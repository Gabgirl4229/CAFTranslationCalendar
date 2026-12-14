const services[] = ;

for each service in services {
  // any volunteers who have already locked in their choice should appear on the site

  // if volunteers want to change their schedule after, the changes will show as tentative and admin permission will be needed to lock it in
  service.addEventListener('change', (event) => {
    const volunteer = event.target.value;

    if (volunteer != 0) {
      // change color of drop down menu to yellow
      // require admin password to lock in choice
    }
  }
}
