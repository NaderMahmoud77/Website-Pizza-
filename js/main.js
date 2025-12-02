let header = document.querySelector('.header')
let wrapper= document.querySelector('.wrapper')
let nav_menu = document.querySelector('.nav-menu')
let close = document.querySelector('.close')
let home_info = document.querySelector('.home-info')
let pizza = document.querySelector('.home-banner .pizza')
let board = document.querySelector('.home-banner .board')
let icons = document.querySelectorAll('.home-banner .icon')
let ic = document.querySelectorAll('.home .ic')
let about = document.querySelector('.about')
let about_us = document.querySelectorAll('.about_us')
let popular = document.querySelector('.popular')
let recipe = document.querySelector('.recipe')
let recipe_image = document.querySelector('.recipe-image')
let recipe_list = document.querySelector('.recipe-list')
let product = document.querySelector('.product')
let pro_items = document.querySelectorAll('.pro-item')
let contact = document.querySelector('.contact')
let contact_info = document.querySelector('.contact-info')
let contact_image = document.querySelector('.contact-image')
let up = document.querySelector('.up')


// show nav bar
wrapper.addEventListener('click' , () =>{
    nav_menu.classList.add('show')
    nav_menu.classList.remove('hid')
    wrapper.classList.toggle('hid')
})

close.addEventListener('click' , () =>{
    nav_menu.classList.remove('show')
    wrapper.classList.remove('hid')
})



// add class active home-ifo and home-banner when windo load
window.addEventListener('load' , () =>{
    home_info.classList.add('active')
    pizza.classList.add('active')
    board.classList.add('active')
    icons.forEach((e) => {
        e.classList.add('active')
    })
    ic.forEach((e) => {
        e.classList.add('active')
    })
})

// when scroll access for section about
window.addEventListener('scroll', () => {
    let scrollMy = window.scrollY;
    let scrollTop = about.offsetTop - about.offsetHeight + 100;
    let scrollTopPop = popular.offsetTop - about.offsetHeight + 100;
    let scrollTopRecipe = recipe.offsetTop - about.offsetHeight + 100;
    let scrollTopProduct = product.offsetTop - about.offsetHeight + 100;
    let scrollTopContact = contact.offsetTop - about.offsetHeight + 100;


    // about
    if (scrollMy >= scrollTop) {
        about_us.forEach((e) => {
            e.classList.add('active');
        });
    }

    // popular
    if (scrollMy >= scrollTopPop) {
       popular.classList.add('active')
    }

    // recipe
    if (scrollMy >= scrollTopRecipe) {
       recipe_image.classList.add('active')
       recipe_list.classList.add('active')
    }

    // Products
      if (scrollMy >= scrollTopProduct) {
        pro_items.forEach((e) => {
            e.classList.add('active');
        });
    }

    // contact
    if (scrollMy >= scrollTopContact) {
        contact_image.classList.add('active')
        contact_info.classList.add('active')
    }


    // add class active for top up
    if(scrollMy >= 100){
         up.classList.add('active')
    }else{
        up.classList.remove('active')
    }
});

// Popular swiper
const swiper = new Swiper('.pop_swiper', {
  loop: true,
  slidesPerView: 'auto',
  centeredSlides: true
})


let navLinkLi = document.querySelectorAll('li')
navLinkLi.forEach((e) => {
    e.addEventListener('click' , () =>{
        nav_menu.classList.add('hid')
        nav_menu.classList.remove('show')
        wrapper.classList.remove('hid')
    })
})