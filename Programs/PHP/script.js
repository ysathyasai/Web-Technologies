document.getElementById("regForm").addEventListener("submit", function (e) {

    // Helper
    function error(msg) {
        alert(msg);
        e.preventDefault();
        return false;
    }

    // Read values
    let rollno   = document.getElementById("Rollno").value.trim();
    let fname    = document.getElementById("firstn").value.trim();
    let lname    = document.getElementById("lastn").value.trim();
    let mobile   = document.getElementById("mobile").value.trim();
    let email    = document.getElementById("mail").value.trim();
    let password = document.getElementById("psswrd").value;
    let city     = document.getElementById("city").value.trim();
    let address  = document.getElementById("add").value.trim();

    let gender   = document.querySelector('input[name="i"]:checked');
    let dept     = document.querySelectorAll('input[name="j[]"]:checked');
    let photo    = document.querySelector('input[type="file"]').files[0];

    // Roll number
    if (!/^[0-9]+$/.test(rollno))
        return error("Roll number must be numeric");

    // Name validation
    if (fname.length < 2 || lname.length < 2)
        return error("Enter valid first and last name");

    // Mobile
    if (!/^[0-9]{10}$/.test(mobile))
        return error("Mobile number must be exactly 10 digits");

    // Email
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
        return error("Invalid email address");

    // Password
    if (password.length < 6)
        return error("Password must be at least 6 characters");

    // Gender
    if (!gender)
        return error("Please select gender");

    // Department
    if (dept.length === 0)
        return error("Select at least one department");

    // Address
    if (address.length < 5)
        return error("Address is too short");

    // File validation
    if (!photo)
        return error("Please upload a photo");

    let allowedTypes = ["image/jpeg", "image/png"];
    if (!allowedTypes.includes(photo.type))
        return error("Only JPG and PNG images are allowed");

    // If everything is valid → allow submit
    alert("Client-side validation successful");
});