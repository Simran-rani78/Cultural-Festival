
document.addEventListener('DOMContentLoaded', () => {

    const copyrightPara = document.querySelector('.copyright p');
    if (copyrightPara) {
        const d = new Date();
        const day = d.getDate();
        const year = d.getFullYear();
        const monthIndex = d.getMonth();
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const monthName = months[monthIndex];

        copyrightPara.innerHTML += "<br>Date: " + day + " | Month: " + monthName + " | Year: " + year;
    }

    const bgButton = document.createElement('button');
    bgButton.innerText = 'Change Background';
    bgButton.style.position = 'fixed';
    bgButton.style.bottom = '20px';
    bgButton.style.right = '20px';
    bgButton.style.padding = '10px';
    bgButton.style.backgroundColor = 'red';
    bgButton.style.color = 'light-red';
    bgButton.style.border = 'none';
    bgButton.style.cursor = 'pointer';

    document.body.appendChild(bgButton);

    bgButton.addEventListener('click', () => {
        if (document.body.style.backgroundColor === 'white') {
            document.body.style.backgroundColor = 'lightgray';
            document.body.style.color = 'black';
        } else {
            document.body.style.backgroundColor = 'white';
            document.body.style.color = '#333';
        }
    });

    const form = document.getElementById('registrationForm');

    if (form) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const eventInput = document.getElementById('event');

        function showError(input, msg) {
            const err = document.getElementById(input.id + 'Error');
            if (err) {
                err.innerText = msg;
                err.style.display = 'block';
            }
        }

        function clearError(input) {
            const err = document.getElementById(input.id + 'Error');
            if (err) {
                err.style.display = 'none';
            }
        }

        nameInput.addEventListener('change', function () {
            if (this.value.trim() === '') {
                showError(this, 'Name required');
            } else {
                clearError(this);
            }
        });

        emailInput.addEventListener('change', function () {
            if (!this.value.includes('@')) {
                showError(this, 'Invalid email');
            } else {
                clearError(this);
            }
        });

        phoneInput.addEventListener('change', function () {
            if (this.value.length !== 10) {
                showError(this, 'Invalid phone');
            } else {
                clearError(this);
            }
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            let valid = true;

            if (nameInput.value === '') {
                showError(nameInput, 'Name required');
                valid = false;
            }

            if (!emailInput.value.includes('@')) {
                showError(emailInput, 'Invalid email');
                valid = false;
            }

            if (phoneInput.value.length !== 10) {
                showError(phoneInput, 'Invalid phone');
                valid = false;
            }

            if (eventInput.value === '') {
                showError(eventInput, 'Select event');
                valid = false;
            }

            if (valid) {
                alert('Success');
                form.reset();
                [nameInput, emailInput, phoneInput, eventInput].forEach(clearError);
            }
        });
    }

    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

});
