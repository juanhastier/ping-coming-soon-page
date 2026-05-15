const form = document.querySelector('form'),
      inputEmail = document.querySelector('#email')


const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
function emailValidate(email) {
  if (email === '') {
      return 'Whoops! It looks like you forgot to add your email'
  }
  
  if (!emailRegEx.test(email)) {
      return 'Please provide a valid email address'
  }

  return ''
}

form.addEventListener('submit', (e) => {
  e.preventDefault()

  const errorSpan = inputEmail.nextElementSibling
  const value = inputEmail.value
  const error = emailValidate(value)

  inputEmail.setAttribute('aria-invalid', !!error)
  inputEmail.classList.toggle('form__input--error', !!error)
  errorSpan.textContent = error

  if (!error) {
    inputEmail.value = ''
  }
})