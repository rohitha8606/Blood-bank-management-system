// Initial blood stock (all zero)
const bloodStock = {
  "A+": 0,
  "A-": 0,
  "B+": 0,
  "B-": 0,
  "AB+": 0,
  "AB-": 0,
  "O+": 0,
  "O-": 0,
};

const stockTableBody = document.querySelector("#stockTable tbody");
const donationForm = document.getElementById("donationForm");

// Function to render stock table rows
function renderStock() {
  stockTableBody.innerHTML = "";
  for (const [group, units] of Object.entries(bloodStock)) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${group}</td><td>${units}</td>`;
    stockTableBody.appendChild(tr);
  }
}

donationForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const dob = document.getElementById("dob").value;
  const contact = document.getElementById("contact").value.trim();
  const address = document.getElementById("address").value.trim();
  const bloodGroup = document.getElementById("bloodGroup").value;
  const units = parseInt(document.getElementById("units").value, 10);
  const imageInput = document.getElementById("image");
  const imageFile = imageInput.files[0];

  // Basic validations
  if (!name || !dob || !contact || !address || !bloodGroup || !units || units <= 0) {
    alert("Please fill all fields correctly.");
    return;
  }

  if (!imageFile) {
    alert("Please upload an image.");
    return;
  }

  // Validate contact pattern (10 digit)
  const contactPattern = /^[0-9]{10}$/;
  if (!contactPattern.test(contact)) {
    alert("Please enter a valid 10-digit contact number.");
    return;
  }

  // Add donated units to stock
  bloodStock[bloodGroup] += units;

  alert(`Thank you, ${name}, for donating ${units} ml of blood (${bloodGroup}).`);

  donationForm.reset();
  renderStock();
});

// Initial render
renderStock();
