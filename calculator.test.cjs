const {test}=require('node:test');
const assert=require('node:assert/strict');
const {compare,percentLabel,formatGBP}=require('../public/calculator.js');
test('default example produces the stated outputs',()=>{
const result=compare(5000000,10,3500);
assert.equal(result.exposure,500000);
assert.equal(result.fee,3500);
assert.equal(percentLabel(result.feePercent),'0.070%');
assert.equal(result.ratio.toFixed(1),'142.9');
assert.equal(formatGBP(result.exposure),'£500,000');
});
test('zero and full hypothetical loss are supported',()=>{
assert.equal(compare(1000000,0,3500).exposure,0);
assert.equal(compare(1000000,100,3500).exposure,1000000);
});
test('invalid values are rejected without NaN or infinity',()=>{
for(const values of [[0,10,3500],[-5,10,3500],[NaN,10,3500],[Infinity,10,3500],[1e13,10,3500],[1e6,-1,3500],[1e6,101,3500],[1e6,10,0]])assert.equal(compare(...values),null);
});
test('very small fee percentages do not round misleadingly to zero',()=>assert.equal(percentLabel(compare(1e12,10,3500).feePercent),'<0.001%'));
