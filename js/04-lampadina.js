// Traccia 04 · La lampadina
// La consegna è nel README, alla voce "04 · La lampadina".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina. Le due immagini sono nella cartella img.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - mi serve il puksante luce che mi vado a prendere con un get ElementbyId
  3 - Imposto un listener, cioè un'azione
*/

// # Il tuo codice

const pulsanteAccendi = document.getElementById('pulsante-luce');
const immagineLampadina = document.getElementById('foto-lampadina');

//in questo caso non devo nè togliere o aggiungere una classe
// mi creo un booleano

let lampadinaAccesa = false;
pulsanteAccendi.addEventListener(`click`, function () {
  if (lampadinaAccesa === false) {
    immagineLampadina.src = 'img/lampadina-accesa.svg';
    immagineLampadina.alt = 'Lampadina accesa'
    pulsanteAccendi.innerText = 'Spegni';
    lampadinaAccesa = true;
  }
  else {
    immagineLampadina.src = 'img/lampadina-spenta.svg';
    immagineLampadina.alt = 'Lampadina spenta';
    pulsanteAccendi.innerText = 'Accendi';
    lampadinaAccesa = false;
  }
}
)