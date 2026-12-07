const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path');
function run(file,req,res) {let out,n=0; const source=fs.readFileSync(path.join(__dirname,'js',file),'utf8'); assert(!/\$httpClient|\$task|\$persistentStore|\$notification|\bfetch\s*\(|XMLHttpRequest|https?:\/\//.test(source)); vm.runInNewContext(source,{$request:req,$response:res,$done:x=>{out=x;n++}}, {timeout:1000}); assert.equal(n,1);return JSON.parse(JSON.stringify(out));}
const ua={headers:{'User-Agent':'Locket/1.0','X-RevenueCat-ETag':'x'}};
const rc={url:'https://firebaseremoteconfig.googleapis.com/v1/projects/locket-4252a/namespaces/firebase:fetch'};
const body=x=>({body:JSON.stringify(x)});
const config={state:'UPDATE',entries:{camera:'{"official":true}',overlay_items:'[]',untouched:'value'}};
let x=JSON.parse(run('Locket_Unlocked.js',rc,body(config)).body);assert.equal(x.entries.untouched,'value');assert.equal(JSON.parse(x.entries.camera).official,true);assert.equal(JSON.parse(x.entries.camera).max_duration,60);assert.equal(JSON.parse(x.entries.overlay_items)[0].items.length,5);assert(!JSON.stringify(x).includes('vercel.app'));
assert.deepEqual(run('Locket_Unlocked.js',{url:'https://example.com'},body(config)),{});
assert.deepEqual(run('Locket_Unlocked.js',rc,body({state:'NO_CHANGE'})),{});
assert.deepEqual(run('Locket_Unlocked.js',rc,{body:'invalid'}),{});
assert.deepEqual(run('Locket.js',{headers:{'User-Agent':'OtherApp'}},body({subscriber:{subscriptions:{},entitlements:{}}})),{});
assert.equal(JSON.parse(run('Locket.js',ua,body({subscriber:{subscriptions:{},entitlements:{}}})).body).subscriber.entitlements.Gold.product_identifier,'com.locket02.premium.yearly');
assert.deepEqual(run('Locket.js',ua,{body:'bad'}),{});
assert.deepEqual(run('Locket2.js',ua,undefined).headers,{'User-Agent':'Locket/1.0'});
assert.deepEqual(run('Locket2.js',{headers:{'User-Agent':'OtherApp','X-RevenueCat-ETag':'x'}},undefined),{});
console.log('PASS: 9 scenario checks, local API scan and configuration assertions.');
