const AppError = require('../utils/AppError');

// Catàleg de demostració. Afegir al carret no reserva material.
const materials = [
  { id: 'led', name: 'Bombeta LED', stock: 6 },
  { id: 'filtre', name: 'Filtre d’aixeta', stock: 2 },
  { id: 'cinta', name: 'Cinta aïllant', stock: 0 },
];

function validateItem({ id, quantity } = {}) {
  const item = materials.find(material => material.id === id);
  if (!item || !Number.isInteger(quantity) || quantity < 0) {
    throw new AppError(422, 'VALIDATION_ERROR', 'Article o quantitat incorrectes.');
  }
  if (quantity > item.stock) {
    throw new AppError(409, 'INSUFFICIENT_STOCK',
      item.stock ? 'Estoc insuficient. Màxim: ' + item.stock + ' unitats.' : 'Article esgotat.');
  }
  return { id, quantity };
}

module.exports = { materials, validateItem };
