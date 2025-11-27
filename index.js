'use strict';


// Tämä skripti lisää uuden "promo-bannerin" sivun yläreunaan vasta pienen viiveen jälkeen.
// Se työntää koko muun sisällön alaspäin -> aiheuttaa selkeän CLS-muutoksen.
const bar = document.createElement('div');
bar.textContent =
    'SUPERBANNER: Myöhässä ilmestyvä kampanja - tämä aiheuttaa tahallisen layout shiftin (CLS-demo).';

Object.assign(bar.style, {
    position: 'relative',
    width: '100%',
    padding: '30px 16px',
    background: '#ffeb3b',
    color: '#222',
    fontWeight: 'bold',
    textAlign: 'center',
    boxSizing: 'border-box',
    zIndex: '10',
});

// Lisätään banneri body:n ensimmäiseksi lapseksi, eli headerin yläpuolelle
document.body.querySelector('#SUPERBANNER').appendChild(bar);


function openFinnish() {
    // Tässä voisi esimerkiksi avata englanninkielisen version.
    // Nyt vain alert opetusesimerkkiä varten.
    alert('Tästä avaisimme suomekieliset sivustot');
}
function openEnglish() {
    // Tässä voisi esimerkiksi avata englanninkielisen version.
    // Nyt vain alert opetusesimerkkiä varten.
    alert('Tästä avaisimme suomekieliset sivustot');
}

document.querySelector('#margheritaButton').addEventListener('click', (event) => {alert('Added Margherita to cart')} );
document.querySelector('#diavolaButton').addEventListener('click', (event) => {alert('Added Diavola to cart')});
document.querySelector('#specialButton').addEventListener('click', (event) => {alert("Added Developer's Special to cart")});
