// Traccia 03 · Il tema scuro
// La consegna è nel README, alla voce "03 · Il tema scuro".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice
const paginaIntera = document.querySelector(`body`);

// ricorda semore che nelle () del query vanno gli apici.

const pulsante = document.getElementById(`pulsante-tema`);
//adesso utilizzo un evento con addEventiListen e toggle(che significa una classe
// che prima c'è poi non c'è)

pulsante.addEventListener('click', function accendiPulsante() {
  paginaIntera.classList.toggle('tema-scuro')
  if (paginaIntera.classList.contains('tema-scuro')) {
    pulsante.innerText = 'Tema chiaro'
    //metto tema chiaro perchè se clicco voglio quello
  }

  else { pulsante.innerText = 'Tema scuro' }
});

//il toggle va fatto sull'elemento a cui vogliamo applicare il tema scuro

//pulsante.addEventListener('click', function modificaPulsante {
// pulsante.classList.toggle('tema-scuro main')

//IMPORTANTE, quando voglio avere due conseguenze se clicco basta un solo Listener