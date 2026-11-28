import {test} from 'node:test';
import assert from 'node:assert/strict';
import {installScore} from '../lib/scoring.ts';
test('score endpoints and weights',()=>{
 assert.equal(installScore({craftsmanship:10,code:10,layout:10,cleanliness:10}),100);
 assert.equal(installScore({craftsmanship:1,code:1,layout:1,cleanliness:1}),10);
 assert.equal(installScore({craftsmanship:10,code:1,layout:1,cleanliness:1}),32.5);
 assert.equal(installScore({craftsmanship:1,code:10,layout:1,cleanliness:1}),37);
 assert.equal(installScore({craftsmanship:1,code:1,layout:10,cleanliness:1}),32.5);
 assert.equal(installScore({craftsmanship:1,code:1,layout:1,cleanliness:10}),28);
});
test('reject invalid categories',()=>{for(const v of [0,11,4.5,NaN,Infinity])assert.throws(()=>installScore({craftsmanship:v,code:5,layout:5,cleanliness:5}),RangeError)});
