const no = document.getElementById('no');
const yes = document.getElementById('yes');

const meuWhatsapp = "5567996114278"

document.querySelectorAll('.date-choice').forEach(btn => {
  btn.addEventListener('click', () => {
    const data = btn.getAttribute('data-date');
    const texto = encodeURIComponent(`combinado, gatim! dia ${data}!`);
    window.open(`https://wa.me/${meuWhatsapp}?text=${texto}`, '_blank');

    document.getElementById('celebrate').innerHTML = `
      <div class="big">enviado!💌</div>
      <p>sua escolha (${data}) foi enviada. te aguardo, ou te busco? bjs gata.</p>
      `;
  });
});


  no.addEventListener('mouseenter', () => {
    no.textContent = 'Sim!';
    no.classList.add('flip');
  });
  no.addEventListener('mouseleave', () => {
    no.textContent = 'Não';
    no.classList.remove('flip');
  });

  function celebrate(){
    document.getElementById('body-content').style.display = 'none';
    document.getElementById('celebrate').classList.add('show');
  }

  yes.addEventListener('click', celebrate);
  no.addEventListener('click', celebrate);