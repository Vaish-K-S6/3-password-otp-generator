function generatePassword() {
    const length = document.getElementById("passwordLength").value;
    const result = document.getElementById("passwordResult");

    if (length <= 0) {
        result.textContent = "Please enter a valid length";
        return;
    }

    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    result.textContent = "Password: " + password;
}

function generateOTP() {
    const otp = Math.floor(1000 + Math.random() * 9000);              
    document.getElementById("otpResult").textContent = "OTP: " + otp;
}
