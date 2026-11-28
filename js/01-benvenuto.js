// Traccia 01 · Il benvenuto della libreria
// La consegna è nel README, alla voce "01 · Il benvenuto della libreria".

// # I dati: sono già pronti, non cambiarli.
const nomeNegozio = 'Libreria Pagine Sparse';
const orarioApertura = '9:30';

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice
const titoloNegozio = document.getElementById(`nome-negozio`);
const paragrafoNegozio = document.getElementById(`messaggio-benvenuto`);

titoloNegozio.innerText = nomeNegozio; //avevo messo le "" ma se metto le "" mi inserisce nomeNegozio invece
//essendo variabile non devo mettere "" così mette Libreria Pagine Sparse";

paragrafoNegozio.innerHTML = `Oggi apriamo alle  <strong> ${orarioApertura} </strong>`;
//per metterlo ingrassetto posso usare strong anche in JS.


