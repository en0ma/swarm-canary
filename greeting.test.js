const {test}=require('node:test');
const assert=require('node:assert/strict');
test('greeting',()=>assert.equal(require('./greeting.js').greet(),'hello swarm'));
