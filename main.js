const elBtn = document.querySelector ('.button')
const elText = document.querySelector ('.text')
const elIcon = document.querySelector ('.icon')
const elIcon2 = document.querySelector ('.icon2')

elBtn.addEventListener('click', () => {
    elText.classList.toggle ('none')
    elIcon.classList.toggle ('none')
    elIcon2.classList.toggle ('none')
    elBtn.classList.toggle ('button__active')
})