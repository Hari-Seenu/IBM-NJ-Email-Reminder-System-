document.getElementById("reminderForm").addEventListener("submit", function(event) {
    event.preventDefault();
  
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;
    const datetime = document.getElementById("datetime").value;
  
    if (!email || !subject || !message || !datetime) {
      alert("Please fill all fields!");
      return;
    }
  
    document.getElementById("confirmation").innerText = 
      `✅ Reminder set for ${email} on ${new Date(datetime).toLocaleString()}`;
  
    // Clear the form
    document.getElementById("reminderForm").reset();
  });
  