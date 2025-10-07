let menuBtn = document.querySelector('.menuBtn');
let sideMenu = document.querySelector('.sideMenu');
let closeBtn = document.querySelector('.closeBtn');
menuBtn.addEventListener('click', () => {
    sideMenu.classList.add('active');
});
closeBtn.addEventListener('click', () => {
    sideMenu.classList.remove('active');
});

let passwordSectionbtn = document.querySelector('.sideMenu .passwordSectionbtn');
let rangeSectionbtn = document.querySelector('.sideMenu .rangeSectionbtn');
let countSectionbtn = document.querySelector('.sideMenu .countSectionbtn');
let passwordSection = document.querySelector('.paswordSection');
let rangeSection = document.querySelector('.rangeSection');
let countSection = document.querySelector('.countSection');
passwordSectionbtn.addEventListener('click', () => {
    passwordSection.style.display = ('flex');
    rangeSection.style.display = ('none');
    countSection.style.display = ('none');
    sideMenu.classList.remove('active');
});
rangeSectionbtn.addEventListener('click', () => {
    rangeSection.style.display = ('flex');
    passwordSection.style.display = ('none');
    countSection.style.display = ('none');
    sideMenu.classList.remove('active');
});
countSectionbtn.addEventListener('click', () => {
    countSection.style.display = ('flex');
    passwordSection.style.display = ('none');
    rangeSection.style.display = ('none');
    sideMenu.classList.remove('active');
});

let passwordInput = document.querySelector('#paswordSection .passwordInput input');
let passwordBtn = document.querySelector('#paswordSection .passwordInput .passwordBtn');
passwordBtn.addEventListener('click', () => {
    if (passwordInput.type == 'password') {
        passwordInput.type = 'text'
        passwordBtn.innerHTML = '<i class="bi bi-eye-slash-fill"></i>'
    } else {
        passwordInput.type = 'password'
        passwordBtn.innerHTML = '<i class="bi bi-eye-fill"></i>'
    };
});

let letter = document.querySelector('#letter');
let capital = document.querySelector('#capital');
let number = document.querySelector('#number');
let length = document.querySelector('#length');
passwordInput.addEventListener('keyup', () => {
    let lcLetters = /[a-z]/g;
    if (passwordInput.value.match(lcLetters)) {
        letter.classList.remove("invalid");
        letter.classList.add("valid");
    } else {
        letter.classList.remove("valid");
        letter.classList.add("invalid");
    };

    let capLetters = /[A-Z]/g;
    if (passwordInput.value.match(capLetters)) {
        capital.classList.remove("invalid");
        capital.classList.add("valid");
    } else {
        capital.classList.remove("valid");
        capital.classList.add("invalid");
    };

    let numbers = /[0-9]/g;
    if (passwordInput.value.match(numbers)) {
        number.classList.remove("invalid");
        number.classList.add("valid");
    } else {
        number.classList.remove("valid");
        number.classList.add("invalid");
    };

    if (passwordInput.value.length >= 8) {
        length.classList.remove("invalid");
        length.classList.add("valid");
    } else {
        length.classList.remove("valid");
        length.classList.add("invalid");
    };
});

let rangeBtn = document.querySelector('.container .rangeBtn');
let price = document.querySelector('.container .heading');
let numberInput = document.querySelector('.numberInput')
rangeBtn.addEventListener('input', () => {
    price.innerText = rangeBtn.value;
});
numberInput.addEventListener('keyup', () => {
    price.innerText = numberInput.value;
    rangeBtn.value = numberInput.value;
    if (numberInput.value < 1 || numberInput.value > 100) {
        numberInput.value = 1;
        price.innerText = numberInput.value;
        rangeBtn.value = numberInput.value;
    }
});

let plusBtn = document.querySelector('.plusBtn');
let minusBtn = document.querySelector('.minusBtn');
let counter = document.querySelector('.counter');
plusBtn.addEventListener('click', () => {
    counter.value = Number(counter.value) + 1;

});
minusBtn.addEventListener('click', () => {
    counter.value = Number(counter.value) - 1;
    if (counter.value < 1) {
        counter.value = 1;
    }

});
counter.addEventListener('keyup', () => {
    if (counter.value < 1) {
        counter.value = 1;
    }

});
counter.addEventListener('click', () => {
    if (counter.value < 1) {
        counter.value = 1;
    }

});
