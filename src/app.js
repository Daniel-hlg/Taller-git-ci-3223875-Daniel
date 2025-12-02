function suma(a, b) {
  return a + b;
}

console.log('App lista');

if (typeof document !== 'undefined') {
  function agregarItem(texto) {
    const lista = document.getElementById('lista');
    const li = document.createElement('li');
    li.textContent = texto;
    lista.appendChild(li);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btnAgregar');
    btn.addEventListener('click', () => {
      agregarItem('Nuevo item');
    });
  });
}

module.exports = suma;
