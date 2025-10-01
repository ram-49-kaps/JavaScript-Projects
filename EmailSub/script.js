  const scriptURL = 'https://script.google.com/macros/s/AKfycbxzCHtyFDJL9XnYItKR5x_BL0ND_YmWkZpxBcKMUPDtrZw_WRvnwKymRJLtNWNPApRAKQ/exec'
  const form = document.forms['submit-to-google-sheet']
  const msg = document.getElementById('msg')

  form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
      .then(response => {
        msg.innerHTML = "Thanks for subscribing!"
      })
      .catch(error => console.error('Error!', error.message))
  })