// Traccia 06 · La playlist
// La consegna è nel README, alla voce "06 · La playlist".

// # I dati: sono già pronti, non cambiarli.
const braniPlaylist = ['Azzurro', 'Volare', 'Felicità', 'Sarà perché ti amo', 'Vamos a la playa'];

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - gli elementi che mi servono della pagina sono: numero brani e lista brani
  3 -
*/

// # Il tuo codice

const numeroBrani = document.getElementById('numero-brani');
const listaBrani = document.getElementById('lista-brani');

let canzone = '';
for (let i = 0; i < braniPlaylist.length; i++) {
  canzone += `<li>${braniPlaylist[i]}</li>`;
}

listaBrani.innerHTML = canzone;
numeroBrani.innerText = `${braniPlaylist.length} brani`
