window.onload = function () {
    var name = localStorage.getItem('name');
    var emails = localStorage.getItem('emails');
    var genders = localStorage.getItem('genders');
    var interests = localStorage.getItem('interests');
    const nameText = document.getElementById('nameText');
    const nameEmail = document.getElementById('nameEmail');
    const nameGender = document.getElementById('nameGender');
    const nameInterest = document.getElementById('nameInterest');
        nameText.textContent = name;
        nameEmail.textContent = emails;
        nameGender.textContent = genders;
        nameInterest.textContent = interests;
        console.log(name);
        console.log(emails);
        console.log(genders);
        console.log(interests);
} 