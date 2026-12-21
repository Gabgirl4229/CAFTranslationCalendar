// Pull the dropdowns from this website and their values from the spreadsheet
const services = document.querySelectorAll('select');
const API_URL = "https://script.google.com/macros/s/AKfycbzEJqnnxOtSfMashgKDRgGnHsGL9cBjHD9HdRFihjZPLedWaDO8izJHttYhdbxC-03yQw/exec";


services.forEach((selectElement) => {
  selectElement.addEventListener('change', async (event) => {
    // Put the 0 check here
    
    // Collect the service and volunteer info (mainly for debugging)
    const service = selectElement.id;
    const volunteer = event.target.value;
    console.log("Service " + service + ", Volunteer " + volunteer);

    //
    if (volunteer != 0) {
      selectElement.value = volunteer;
      selectElement.style.backgroundColor = "beige";
      selectElement.disabled = "true";

      try {
        await fetch(API_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8"
          },
          body: JSON.stringify({
            id: service,
            value: volunteer
          })
        });
        
        console.log("Spreadsheet updated (maybe)");
      } catch (error) {
        console.error("Oops! ", error);
      } finally {
        selectElement.disabled = false;
      }
      // require admin password to lock in choice
    }
  });
});
