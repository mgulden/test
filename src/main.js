import './style.css'

// Mobilde menü düğmesi: menüyü açıp kapatır.
const dugme = document.querySelector('.menu-dugme')
const menu = document.querySelector('#ana-menu')
if (dugme && menu) {
  dugme.addEventListener('click', () => {
    const acik = menu.classList.toggle('acik')
    dugme.setAttribute('aria-expanded', String(acik))
  })
}

// Alt bilgideki yılı güncel tutar.
for (const yil of document.querySelectorAll('[data-yil]')) {
  yil.textContent = String(new Date().getFullYear())
}
