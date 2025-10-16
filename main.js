let passwordBox = document.getElementById('passwordBox');
let generateBtn = document.getElementById('generateBtn');
let copyBtn = document.getElementById('copyBtn');

generateBtn.onclick = function() {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let passwordNumber = 12;
    let password = "";

    for(let i = 0; i < passwordNumber; i++) {
        let randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordBox.value = password;
}

copyBtn.onclick = function() {
    passwordBox.select();
    passwordBox.setSelectionRange(0, 99999);
    document.execCommand("copy");
    alert("Password copied: " + passwordBox.value);
}
