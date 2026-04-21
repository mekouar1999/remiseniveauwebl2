console.log('bonjour ziyad')

const navbarrr = document.getElementById('navbarrr');
console.log(navbarrr)

const toogle = document.getElementById('toogle');
console.log(toogle)

toogle.addEventListener('click', () => {
   navbarrr.classList.toggle('close')
}) 

