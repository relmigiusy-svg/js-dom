// Traccia 02 · I libri in saldo
// La consegna è nel README, alla voce "02 · I libri in saldo".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina: sono i libri della lista.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice
const libriInSaldo = document.querySelectorAll(`.in-saldo`);
//quello che mi restituisce il query ALL è una NodeList (non proprio array)
//ma concettualmente quasi.
const paragrafoConteggio = document.getElementById(`conteggio-saldi`);

// devo ricordare che se aggiungo direttamente la classe evidenziato mi prende 
// solo la prima, mentre io li voglio tutti, quindi applico un forEach

//uso il forEach e all'interno della funzione del forEach dico quello che voglio fare.
//RICORDA: EVIDENZIATO viene preso da CSS per questo sa che deve essere giallo
libriInSaldo.forEach((libroInSaldo) => { libroInSaldo.classList.add('evidenziato') });

paragrafoConteggio.innerText = `Libri in saldo : ${libriInSaldo.length}`
//.lenght si usa per avere il conteggio.
