var burger = document.getElementById('mn-btn');
var nav = document.getElementById('nav');
var navLinks = nav.querySelectorAll('a');
var sections = document.querySelectorAll('main section[id]');


function setMenu(open) {
  if (open) {
    nav.classList.add('open');
  } else {
    nav.classList.remove('open');
  }
  burger.setAttribute('aria-expanded', open);
}

burger.addEventListener('click', function () {
  setMenu(!nav.classList.contains('open'));
});

nav.addEventListener('click', function (e) {
  if (e.target.tagName === 'A') {
    setMenu(false);
  }
});


function highlightNav() {
  var line = window.innerHeight * 0.45;
  for (var i = 0; i < sections.length; i++) {
    var box = sections[i].getBoundingClientRect();
    if (box.top <= line && box.bottom > line) {
      for (var j = 0; j < navLinks.length; j++) {
        if (navLinks[j].getAttribute('href') === '#' + sections[i].id) {
          navLinks[j].classList.add('active');
        } else {
          navLinks[j].classList.remove('active');
        }
      }
    }
  }
}

window.addEventListener('scroll', highlightNav);
highlightNav();


var lightbox = document.getElementById('lb');
var lightboxImg = lightbox.querySelector('img');

document.querySelector('.cer-grd').addEventListener('click', function (e) {
  var card = e.target.closest('.cer-crd');
  if (card) {
    var img = card.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.showModal();
  }
});

document.getElementById('lbx').addEventListener('click', function () {
  lightbox.close();
});

lightbox.addEventListener('click', function (e) {
  if (e.target === lightbox) {
    lightbox.close();
  }
});


document.getElementById('yr').textContent = new Date().getFullYear();
