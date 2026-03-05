document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault(); 
    const name = document.getElementById("name").value;
    const slot = document.getElementById("slot").value;

    const message = document.getElementById("message");
    message.textContent = `✅ Slot booked successfully for ${name} at ${slot}`;
    message.style.color = "green";
    message.style.backgroundColor = "#e8f5e8";
    message.style.padding = "10px";
    message.style.borderRadius = "6px";
    
    this.reset();
});