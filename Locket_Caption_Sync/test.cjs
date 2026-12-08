const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const code = fs.readFileSync(__dirname + '/LocketCaptionSync.js', 'utf8');
function run(payload, url='https://api.locketcamera.com/generateCaption') {
  let out, calls=0;
  vm.runInNewContext(code, {$request:{url},$response:{body:typeof payload==='string'?payload:JSON.stringify(payload)},$done:x=>{out=x;calls++}});
  assert.equal(calls,1); return JSON.parse(JSON.stringify(out));
}
const a = {result:{status:200,data:{headline:'old',id:'original'},headline:'old',other:'unchanged'}};
const b = JSON.parse(run(a).body);
assert.equal(b.result.data.headline,'🐐 SIUUUUUU! ⚽');
assert.equal(b.result.headline,'🐐 SIUUUUUU! ⚽');
assert.equal(b.result.data.id,'original');
assert.equal(b.result.other,'unchanged');
assert.deepEqual(run({result:{status:403,caption:'old'}}),{});
assert.deepEqual(run({result:{status:200,data:{id:'original'}}}),{});
assert.deepEqual(run({result:{status:200,data:{quotes:[{quote:'original'}]}}}),{});
assert.deepEqual(run('invalid json'),{});
assert.deepEqual(run(a,'https://example.com/generateCaption'),{});
assert.deepEqual(run(a,'https://api.locketcamera.com/postMoment'),{});
console.log('PASS: 7 response cases');
