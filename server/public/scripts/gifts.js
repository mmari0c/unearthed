const renderGifts = async () => {
   const response = await fetch('/gifts')
   const data = await response.json()

   const mainContent = document.getElementById('main-content')

   if (data) {
      data.map(gift => {
         const card = document.createElement('div')
         card.className = 'card'
         
         const topContainer = document.createElement('div')
         topContainer.className = 'top-container'

         const bottomContainer = document.createElement('div')
         bottomContainer.className = 'bottom-container'

         topContainer.style.backgroundImage = `url(${gift.image})`

         const h3 = document.createElement('h3')
         h3.textContent = gift.name
         bottomContainer.appendChild(h3)

         const p = document.createElement('p')
         p.textContent = 'Price: $' + gift.pricePoint
         bottomContainer.appendChild(p)

         const pAudience = document.createElement('p')
         pAudience.textContent = 'Great For: ' + gift.audience
         bottomContainer.appendChild(pAudience)

         const a = document.createElement('a')
         a.textContent = 'Read More >'
         a.href = `/gifts/${gift.id}`
         a.setAttribute('role', 'button')
         bottomContainer.appendChild(a)

         card.appendChild(topContainer)
         card.appendChild(bottomContainer)

         mainContent.appendChild(card)
   
      })
   } else {
      const h2 = document.createElement('h2')
      h2.textContent = 'No Gifts Available :('
      mainContent.appendChild(h2)
   }
}

const renderGift = async () => {
   const giftID = window.location.pathname.split('/').pop()

   const response = await fetch('/gifts')
   const data = await response.json()

   const gift = data.find(g => g.id === Number(giftID))

   if (gift) {
      document.getElementById('image').src = gift.image || ''
      document.getElementById('name').textContent = gift.name
      document.getElementById('submittedBy').textContent = 'Submitted by: ' + gift.submittedBy
      document.getElementById('submittedOn').textContent = 'Submitted on: ' + gift.submittedOn
      document.getElementById('pricePoint').textContent = 'Price: $' + gift.pricePoint
      document.getElementById('audience').textContent = 'Great For: ' + gift.audience
      document.getElementById('description').textContent = gift.description
   }
}

const requestedUrl = window.location.href.split('/').pop()

if (requestedUrl) {
   window.location.href = '../404.html'
} else {
   renderGifts()
}

renderGift()