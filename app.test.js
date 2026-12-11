const assert = require('assert');
const { sumar } = require('./app');
assert.strictEqual(sumar(2, 3), 5);
assert.strictEqual(sumar(0, 0), 0);
assert.strictEqual(sumar(-1, 1), 0);
console.log('Todos los tests pasaron');
