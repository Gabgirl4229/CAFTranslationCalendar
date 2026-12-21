// Pull the dropdowns from this website and their values from the spreadsheet
const services = document.querySelectorAll('select');
const API_URL = "https://script.google.com/macros/s/AKfycbzEJqnnxOtSfMashgKDRgGnHsGL9cBjHD9HdRFihjZPLedWaDO8izJHttYhdbxC-03yQw/exec";


services.forEach((selectElement) => {
  // Collect the original values before any changes are made
  volunteerPrev = selectElement.value;
  
  selectElement.addEventListener('change', async (event) => {
    // When a change is made, save the new value in this variable
    const volunteerCurr = event.target.value;

    // If changing from one volunteer to another, color the dropdown yellow to indicate "pending approval"
    if (volunteerPrev != 0) {
      selectElement.style.backgroundColor = "beige";
    }
    
    // Save changes to the spreadsheet
    selectElement.value = volunteerCurr;
    selectElement.disabled = "true";
    
    try {
      await fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          service: event.target.id,
          official: volunteerCurr,
          pending: ""
        })
      });
      
      console.log("Spreadsheet updated (maybe)");
    } catch (error) {
      console.error("Oops! ", error);
    } finally {
      selectElement.disabled = false;
    }
    
    // Require admin password to lock in choice
    
  });
});
