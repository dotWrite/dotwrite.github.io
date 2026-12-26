// Each link opens a screenshot directly when scripting is unavailable.
const tour = document.querySelector('.tour')
const choices = tour.querySelector('.choices')
const preview = tour.querySelector('.demo')
const image = preview.querySelector('img')
const caption = preview.querySelector('.caption')
const description = document.createElement('p')
description.className = 'explain'

function selectExample(link) {
  choices.querySelector('[aria-current]')?.removeAttribute('aria-current')
  link.setAttribute('aria-current', 'true')
  preview.href = image.src = link.href
  image.alt = link.dataset.alt
  description.replaceChildren(...link.querySelector('p').cloneNode(true).childNodes)
  caption.textContent = link.querySelector('h3').textContent + ' · View full size'
}

choices.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  selectExample(link)
})
choices.append(description)
selectExample(choices.querySelector('a'))
tour.classList.add('interactive')

const lightbox = document.querySelector('.lightbox')
if (lightbox?.showModal) {
  const zoom = lightbox.querySelector('.zoom')
  for (const link of document.querySelectorAll('a.capture, a.demo, .examples .text-link')) {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const enlarged = new Image()
      enlarged.alt = link.querySelector('img')?.alt || link.closest('article').querySelector('h3').textContent
      enlarged.src = link.href
      zoom.replaceChildren(enlarged)
      zoom.setAttribute('aria-pressed', 'false')
      zoom.setAttribute('aria-label', 'Zoom screenshot. ' + enlarged.alt)
      link.focus({preventScroll: true})
      lightbox.showModal()
    })
  }
  zoom.addEventListener('click', () => {
    zoom.setAttribute('aria-pressed', String(zoom.getAttribute('aria-pressed') !== 'true'))
  })
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox || event.target.closest('.close-preview')) lightbox.close()
  })
}
