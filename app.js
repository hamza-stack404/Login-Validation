let form = document.getElementById("login-form")
let username = document.getElementById("username-input")
let user_error = document.getElementById("username-error")
let password = document.getElementById("password-input")
let pass_error = document.getElementById("password-error")
let toggle = document.getElementById("toggle-password")
let remember = document.getElementById("remember-checkbox")
let submit = document.getElementById("submit-btn")
let success = document.getElementById("success-banner")


form.addEventListener('submit', function (event) {
    event.preventDefault()
     let hasError = false


    if (username.value.trim() === "" || !username.value.includes('@')) {
        user_error.textContent = "Username must not be empty or contain '@'"
        user_error.classList.add("is-visible")
        hasError = true
    } else {
        user_error.classList.remove("is-visible")
    }


    if (password.value.length < 6 ) {
        pass_error.textContent = "Password must be atleast 6 character long"
        pass_error.classList.add("is-visible")
        hasError = true
    } else {
        pass_error.classList.remove("is-visible")
    }


    if (hasError) {
        return
    } else {
        success.classList.add("is-visible")
    }

})


toggle.addEventListener('click', function() {
    if (password.type === "password") {
        password.type = "text"
    } else {
        password.type = "password"
    }
})