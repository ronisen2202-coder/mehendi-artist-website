// Load Reviews from LocalStorage
const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
const reviewList = document.getElementById("reviewList");

reviews.forEach(r => {
  const div = document.createElement("div");
  div.className = "review-box";
  div.innerHTML = `<h4>${r.name}</h4><p>${r.message}</p>`;
  reviewList.appendChild(div);
});

// Booking Form
document.getElementById("bookingForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;
  const service = document.getElementById("service").value;

  const message = `Hello, I want to book ${service} on ${date}. My name is ${name}`;
  
  window.open(`https://wa.me/917029025520?text=${encodeURIComponent(message)}`, "_blank");

  // Razorpay Payment
  var options = {
    key: "YOUR_RAZORPAY_KEY",
    amount: 50000, // 500 INR
    currency: "INR",
    name: "Royal Mehendi Art",
    description: "Advance Booking Payment",
    handler: function () {
      alert("Payment Successful!");
    }
  };

  var rzp = new Razorpay(options);
  rzp.open();
});