for (let i = 1; i <= 45; i++) {
  // any volunteers who have already locked in their choice should appear on the site
  service = document.getElementById(`${i}`);
  // if volunteers want to change their schedule after, the changes will show as tentative and admin permission will be needed to lock it in
  service.addEventListener('change', (event) => {
    const volunteer = event.target.value;
    
    if (volunteer != 0) {
      service.value = volunteer;
      service.style.backgroundColor = "beige";
      // require admin password to lock in choice
    }
  });
}
