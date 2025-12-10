var textInput = document.getElementById('text');
var emailInput = document.getElementById('email');
let gender = document.getElementsByName('gender');
let interest = document.getElementsByName('sport');
const btn = document.getElementById('register');

function input () {
    localStorage.setItem('name',textInput.value);
    localStorage.setItem('emails',emailInput.value);
    
    // console.log(nameText)
    // console.log(nameEmail)

    // alert(`Name : ${nameText}`);
    // alert(`Email : ${nameEmail}`)

};

function selection() {
    event.preventDefault();  
    var result = '';
    var shows = [];
    for(let inputgender of gender) {
        if(inputgender.checked) {
            result = inputgender.value;
        }
    };
    localStorage.setItem('genders',result);
    console.log(result);
    
    for(let inputInterest of interest) {
        if (inputInterest.checked){
            shows.push(inputInterest.value);
        }
    };
    localStorage.setItem('interests',shows);
    console.log(shows);
};

btn.addEventListener('click', () => {
    window.location.href = 'result.html';
    console.log("click");
    input();
    selection();
})
