/*===== MENU SHOW Y HIDDEN =====*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/*===== SHOW MENU =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show')
    })
}

/*===== HIDE MENU =====*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show')
    })
}

/*===== REMOVE MENU MOBILE =====*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*===== SCROLL SECTIONS ACTIVE LINK =====*/
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        const sectionId = current.getAttribute('id')
        const navLink = document.querySelector('.nav__menu a[href*="' + sectionId + '"]')
        if(!navLink) return

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            navLink.classList.add('active-link')
        }else{
            navLink.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*===== CHANGE BACKGROUND HEADER =====*/ 
function scrollHeader(){
    const nav = document.querySelector('.l-header')
    if(!nav) return
    if(window.scrollY >= 200) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

/*===== CONTACT FORM - SUBMIT TO FORMSPREE & CLEAR FIELDS =====*/
const contactForm = document.getElementById('contactForm')
if(contactForm){
    contactForm.addEventListener('submit', async function(e){
        e.preventDefault()
        const formData = new FormData(contactForm)
        const submitBtn = contactForm.querySelector('input[type="submit"]')
        const originalBtnText = submitBtn.value
        submitBtn.value = 'Sending...'
        submitBtn.disabled = true
        try {
            const res = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            })
            if(res.ok){
                contactForm.reset()
                submitBtn.value = 'Sent!'
                const successMsg = document.getElementById('contactSuccessMsg')
                if(successMsg){
                    successMsg.textContent = 'Thank you! Your message has been sent.'
                    successMsg.classList.add('is-visible')
                    setTimeout(function(){
                        successMsg.classList.remove('is-visible')
                        successMsg.textContent = ''
                    }, 4000)
                }
                setTimeout(function(){ submitBtn.value = originalBtnText; submitBtn.disabled = false }, 2000)
            } else {
                submitBtn.value = originalBtnText
                submitBtn.disabled = false
            }
        } catch(err){
            submitBtn.value = originalBtnText
            submitBtn.disabled = false
        }
    })
}
