// Traccia 05 · Il contatore dei "Mi piace"
// La consegna è nel README, alla voce "05 · Il contatore dei "Mi piace"".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
const massimoLike = 10;

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice

const numeroLike = document.getElementById('numero-like');
const pulsanteLike = document.getElementById('pulsante-like');
const pulsanteAzzera = document.getElementById('pulsante-azzera');
const messaggioLike = document.getElementById('messaggio-like');

let contatoreLike = 0;



// ad ogni click il il contatore sale di 1
//quindi metto un event

pulsanteLike.addEventListener('click', function () {
  contatoreLike++;
  numeroLike.innerText = contatoreLike;
  if (contatoreLike === massimoLike) {
    pulsanteLike.disabled = true;


    messaggioLike.innerText = 'Hai raggiunto il massimo'
  }
}
)

pulsanteAzzera.addEventListener('click', function () {
  contatoreLike = 0;
  numeroLike.innerText = contatoreLike;
  pulsanteLike.disabled = false;
  // messaggioLike.disabled = true; il disabled non funziona in questo caso perchè è in <p>
  messaggioLike.innerText = '';
}
)
