const form = document.getElementById("booking-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    status.innerText = "Sending your message...";

    const data = new FormData(form);
    
    // Your Google Script URL
    const action = "PASTE YOUR GOOGLE SCRIPT URL HERE";

    fetch(action, {
    method: "POST",
    body: data,
    mode: "no-cors", 
    })
    .then(() => {
    
        status.innerText = "Message 'sent' successfully!";
        form.reset();
    })
    .catch((error) => {
        status.innerText = "Oops! There was a problem.";
        console.error("Error:", error);
    });
});
