document.addEventListener('DOMContentLoaded', function() {
    const submitBtn = document.getElementById('btn');


    submitBtn.addEventListener('click', function() {
    const nameInput = document.getElementById('name')
    const ageInput = document.getElementById('age')

    if (nameInput.value.trim() === "" || ageInput.value.trim() === "") {
        alert('Пожалуйста, заполните все поля');
        return;
    }

    window.location.href = 'second.html'
})
})


