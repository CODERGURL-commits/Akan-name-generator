document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const resultSection = document.createElement("p"); 
  document.body.appendChild(resultSection);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get input values
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;

    if (!dob) {
      resultSection.textContent = "Please enter your date of birth.";
      return;
    }

    if (!gender) {
      resultSection.textContent = "Please select a gender.";
      return;
    }

    // Convert DOB into a Date object
    const birthDate = new Date(dob);
    const dayIndex = birthDate.getDay(); // 0=Sunday, 1=Monday ... 6=Saturday

    // Days of the week
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    // Akan names
    const maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
    const femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"];

    // Pick Akan name
    let akanName;
    if (gender === "male") {
      akanName = maleNames[dayIndex];
    } else {
      akanName = femaleNames[dayIndex];
    }

    // Show result
    resultSection.textContent = `You were born on a ${days[dayIndex]} and your Akan name is ${akanName}.`;
  });
});
