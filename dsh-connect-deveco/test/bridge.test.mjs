import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import vm from 'node:vm';
const host=pathToFileURL('D:/DeepSeek_Harness/resources/app/dsh/package.json').href;
const hook=registerHooks({resolve(s,c,next){
  if(c.parentURL?.endsWith('/lib/index.js')&&c.parentURL.includes('/dsh-connect-deveco/')&&/^@(deepseek-ai|earendil-works)\//.test(s))return next(s,{...c,parentURL:host});
  return next(s,c);
}});
const { apply, name }=await import('../lib/index.js');
hook.deregister();
const { runProxy }=await import('../lib/runtime/proxy.js');
const p=await mkdtemp(join(tmpdir(),'deveco-dsh-fixture-'));
process.env.DSH_HOME=p;
test('native entry registers a separate provider with actual Harness 0.2.2 libraries',async()=>{
  const routes=new Map(), stop=[], calls={};
  function effect(effect){stop.push(effect());}
  const ctx={
    llm:{
      registerAdapter(ids,a){calls.adapter=a;calls.ids=ids;const off=()=>{calls.stopped=true;};off.replace=()=>{};return off;},
      registerConfigurableProviders(rows){calls.rows=rows;return ()=>{};},
      registerModelDiscovery(n,fn){calls.discovery=[n,fn];return ()=>{};},
    },
    effect,
    inject(names,fn){assert.deepEqual(names,['webServer']);fn({effect,webServer:{register(r){routes.set(r.path,r.handler);return ()=>routes.delete(r.path);}}});},
  };
  apply(ctx);
  const base='/plugins/dsh-connect-deveco/';
  const mock=async(action,{method='GET',host='127.0.0.1:1234',origin,marker,site,peer='127.0.0.1'}={})=>{
    let code,body;
    await routes.get(base+action)({method,headers:{host,origin,'x-dsh-deveco':marker,'sec-fetch-site':site},socket:{remoteAddress:peer}},
      {writeHead(n){code=n;},end(s){body=JSON.parse(s);}});
    return [code,body];
  };
  try {
    assert.equal(name,'dsh-connect-deveco');
    assert.deepEqual(calls.ids,['deveco']);
    assert.equal(calls.adapter.providerInfo('deveco').name,'DevEco Code');
    assert.equal(calls.rows[0].provider,'deveco');
    assert.deepEqual(await calls.discovery[1]({provider:'workbuddy'}),[]);
    const [code, state]=await mock('status');
    const {csrf,reasoningCatalog,quotaSupported,...status}=state;
    assert.equal(quotaSupported,true);
    assert.equal(reasoningCatalog,true);
    assert.equal(code,200);
    assert.match(csrf,/^[a-f0-9]{64}$/);
    assert.deepEqual(status,{signedIn:false,models:[]});
    assert.equal((await mock('status',{peer:'192.0.2.5'}))[0],403);
    assert.equal((await mock('status',{host:'example.invalid'}))[0],403);
    assert.equal((await mock('status',{site:'cross-site'}))[0],403);
    assert.equal((await mock('status',{origin:'https://example.invalid'}))[0],403);
    assert.equal((await mock('login'))[0],405);
    assert.equal((await mock('login',{method:'POST',origin:'https://example.invalid',marker:csrf}))[0],403);
    assert.equal((await mock('refresh',{method:'POST',marker:'1'}))[0],403);
    assert.equal((await mock('refresh',{method:'POST',marker:csrf,site:'cross-site'}))[0],403);
    assert.equal((await mock('refresh',{method:'POST',marker:csrf,host:'example.invalid'}))[0],403);
    assert.deepEqual(await mock('refresh',{method:'POST',marker:csrf}),[200,{signedIn:false,models:[]}]);
    assert.deepEqual(await mock('refresh',{method:'POST',origin:'http://127.0.0.1:1234',marker:csrf}),[200,{signedIn:false,models:[]}]);
    // Exercise the Desktop-shaped login action without contacting Huawei or persisting an account.
    assert.equal((await mock('quota',{method:'POST'}))[0],403);
    assert.equal((await mock('quota',{method:'POST',marker:csrf}))[0],401);
    const transport=globalThis.fetch;
    let intercepted=0;
    globalThis.fetch=async (url,opts)=>{
      if(!String(url).endsWith('/v2/login'))return transport(url,opts);
      assert.equal(opts.redirect,'manual');
      intercepted++;
      return new Response(null,{status:302,headers:{location:'https://cn.devecostudio.huawei.com/fixture'}});
    };
    try {
      assert.deepEqual(await mock('login',{method:'POST',marker:csrf}),[200,{url:'https://cn.devecostudio.huawei.com/fixture'}]);
      assert.equal(intercepted,1);
    } finally { globalThis.fetch=transport; }
    globalThis.fetch=async (url,opts)=>{
      if(String(url).endsWith('/v2/status'))return Response.json({logged_in:true});
      if(String(url).endsWith('/v2/models'))return Response.json({data:[
        {id:'fixture-reasoning',reasoning_efforts:['low','high','max','high','unknown','none'],default_reasoning_effort:'high'},
        {id:'fixture-no-efforts',reasoning_efforts:[],default_reasoning_effort:'max'},
      ]});
      return transport(url,opts);
    };
    try {
      const [refreshCode,refreshed]=await mock('refresh',{method:'POST',marker:csrf});
      assert.equal(refreshCode,200);
      assert.deepEqual(refreshed.models[0].reasoningEfforts,['low','high','max']);
      assert.equal(refreshed.models[0].defaultReasoningEffort,'high');
      const native=await calls.adapter.resolveModel('deveco','fixture-reasoning');
      assert.deepEqual(native.reasoning.efforts.map(x=>x.id),['low','high','max']);
      assert.equal((await calls.adapter.resolveModel('deveco','fixture-no-efforts')).reasoning,undefined);
    } finally { globalThis.fetch=transport; }
    assert.equal((await mock('logout',{method:'POST',marker:csrf}))[0],200);
  }finally{stop.reverse().forEach(f=>f?.());}
  assert.equal(calls.stopped,true);
  assert.equal(routes.size,0);
});
test('private loopback transport requires its process proof and remains signed out',async()=>{
  const key='b'.repeat(64);
  await assert.rejects(runProxy({port:17128,hostname:'127.0.0.1',dshSecret:key,tokenPath:join(p,'never')}));
  const proxy=await runProxy({port:0,hostname:'127.0.0.1',dshSecret:key,tokenPath:join(p,'fixture.json')});
  const url='http://127.0.0.1:'+proxy.port+'/v2/status';
  try{
    assert.notEqual(proxy.port,0);
    assert.equal((await fetch(url)).status,403);
    const r=await fetch(url,{headers:{authorization:'Bearer '+key}});
    assert.equal(r.status,200);
    assert.equal((await r.json()).logged_in,false);
  }finally{await proxy.stop();}
});
test('renderer module uses the same two configuration slots as WorkBuddy',async()=>{
  let mod,c;
  const React={createElement:(tag,props,...kids)=>({tag,props,kids}),useEffect(){},useRef(){return{};},useState:v=>[v,()=>{}]};
  vm.runInNewContext(await readFile(new URL('../lib/client.js',import.meta.url),'utf8'),{window:{__ModuleLoader__:{load(opts){mod=opts;}}}});
  assert.equal(mod.id,'dsh-connect-deveco');
  const plugin=mod.factory(()=>React);
  const slots=[];
  plugin.apply({effect:f=>f(),slots:{inject(n,f){return f();},register(s,Card){slots.push(s.name);c=Card;}}});
  assert.deepEqual(slots,['plugins.bundle.config','plugins.row.config']);
  const card=c();
  assert.equal(card.props['aria-label'],'DevEco Code');
  assert.deepEqual(card.kids.filter(x=>x?.tag==='button').map(x=>x.kids[0]),['\u767b\u5f55\u534e\u4e3a\u8d26\u53f7','\u5237\u65b0\u6a21\u578b','\u9000\u51fa\u767b\u5f55']);
});
test.after(async()=>{await new Promise(r=>setTimeout(r,150));await rm(p,{recursive:true,force:true});});
