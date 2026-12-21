// Pull the dropdowns from this website and their values from the spreadsheet
const services = document.querySelectorAll('select');
const API_URL = "https://script.google.com/macros/s/AKfycbzEJqnnxOtSfMashgKDRgGnHsGL9cBjHD9HdRFihjZPLedWaDO8izJHttYhdbxC-03yQw/exec";


services.forEach((selectElement) => {
  // Collect the original values before any changes are made
  let volunteerPrev = selectElement.value;
  
  selectElement.addEventListener('change', async (event) => {
    // When a change is made, save the new value in this variable
    const volunteerCurr = event.target.value;

    // If changing from one volunteer to another, color the dropdown yellow to indicate "pending approval"
    if (volunteerPrev != 0) {
      selectElement.style.backgroundColor = "beige";
    }
    
    selectElement.disabled = "true";

    // Save changes to the spreadsheet
    try {
      await fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          service: event.target.id,
          official: (volunteerPrev != 0) ? "" : volunteerCurr, // Save to official roster if slot was previously empty
          pending: (volunteerPrev != 0) ? volunteerCurr : "" // Save to pending roster if someone else was already volunteering
        })
      });

      // Remember the new selection
      volunteerPrev = volunteerCurr;
      
    } catch (error) {
      console.error("Oops! ", error);
    } finally {
      selectElement.disabled = false;
    }
    
    // Require admin password to lock in choice
    
  });
});
