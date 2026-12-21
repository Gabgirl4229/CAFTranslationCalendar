const services = document.querySelectorAll('select');
const API_URL = "https://script.google.com/macros/s/AKfycbzEJqnnxOtSfMashgKDRgGnHsGL9cBjHD9HdRFihjZPLedWaDO8izJHttYhdbxC-03yQw/exec";


services.forEach((selectElement) => {
  // if volunteers want to change their schedule, the changes will show as tentative and admin permission will be needed to lock it in
  selectElement.addEventListener('change', async (event) => {
    const service = selectElement.id;
    const volunteer = event.target.value;
    console.log("Service " + service + ", Volunteer " + volunteer);
    
    if (volunteer != 0) {
      selectElement.value = volunteer;
      selectElement.style.backgroundColor = "beige";
      selectElement.disabled = "true";

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8"
          },
          body: JSON.stringify({
            id: service,
            value: volunteer
          })
        });

        const result = await response.json();

        if (!result.success) {
          throw new Error("Spreadsheet update failed!");
        }

        console.log("Spreadsheet updated");
      } catch (error) {
        console.error("Oops! ", error);
      } finally {
        selectElement.disabled = false;
      }
      // require admin password to lock in choice
    }
  });
});
