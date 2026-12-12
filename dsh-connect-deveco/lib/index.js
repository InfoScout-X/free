import { randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createProvider } from '@earendil-works/pi-ai';
import { openAICompletionsApi } from '@earendil-works/pi-ai/api/openai-completions.lazy';
import { PiAiAdapter } from '@deepseek-ai/dsh-llm-pi-ai';
import { resolveRetryPolicy } from '@deepseek-ai/dsh-llm';
import { runProxy } from './runtime/proxy.js';
export const name='dsh-connect-deveco';
export const inject=['llm','settings'];
const path='/plugins/dsh-connect-deveco/';
const knownEfforts=['minimal','low','medium','high','xhigh','max'];
const modelsFrom=(data, url)=>Array.isArray(data?.data)? data.data.slice(0,100).flatMap(m=>{
  if(typeof m.id!=='string'|| !/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,99}$/.test(m.id)) return [];
  const lim=(v,d,max)=>Number.isInteger(v)&&v>0?Math.min(v,max):d;
  const declared=Array.isArray(m.reasoning_efforts)?m.reasoning_efforts:[];
  const efforts=knownEfforts.filter(level=>declared.includes(level));
  // Do not map off: pi-ai would then send off even when no effort was selected.
  const thinkingLevelMap=Object.fromEntries(['off',...knownEfforts].map(level=>[level,efforts.includes(level)?level:null]));
  const defaultReasoningEffort=efforts.includes(m.default_reasoning_effort)?m.default_reasoning_effort:undefined;
  return [{id:m.id,name:m.id,api:'openai-completions',provider:'deveco',baseUrl:url,input:['text'],reasoning:efforts.length>0,thinkingLevelMap,defaultReasoningEffort,contextWindow:lim(m.context_length,170000,1000000),maxTokens:lim(m.max_output_tokens,32000,128000),cost:{input:0,output:0,cacheRead:0,cacheWrite:0},compat:{supportsReasoningEffort:efforts.length>0}}];
}):[];
const auth={credentials:{async read(){},async list(){return [];},async modify(){throw new Error('DevEco credentials are managed separately');},async delete(){}},authContext:{async env(){},async fileExists(){return false;}}};
function reply(res,status,body){
  res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','cross-origin-resource-policy':'same-origin','x-content-type-options':'nosniff'});
  res.end(JSON.stringify(body));
}
function localRequest(req){
  const {host,origin}=req.headers;
  if(typeof host!=='string'||! /^(?:localhost|127\.0\.0\.1|\[::1\])(?::[0-9]{1,5})?$/i.test(host))return false;
  if(req.headers['sec-fetch-site']==='cross-site')return false;
  // Desktop validates its renderer origin, then strips Origin on the Host hop.
  return origin===undefined||origin==='http://'+host||origin==='https://'+host;
}
function sameProof(received,expected){
  return typeof received==='string'&&/^[a-f0-9]{64}$/.test(received)&&timingSafeEqual(Buffer.from(received,'hex'),Buffer.from(expected,'hex'));
}
export function apply(ctx){
  const ns=ctx.fiber?.entry?.options?.id??name;
  const secret=randomBytes(32).toString('hex');
  // Independent from the private proxy bearer; rotation follows the plugin lifecycle.
  const csrf=randomBytes(32).toString('hex');
  let started, catalog=[], endpoint, disposed=false, refreshing;
  const state=join(process.env.DSH_HOME||join(homedir(),'.dsh'),'connect-deveco');
  function proxy(){
    if(disposed)throw new Error('DevEco connector stopped');
    return started ??= mkdir(state,{recursive:true,mode:0o700})
      .then(()=>runProxy({port:0,hostname:'127.0.0.1',dshSecret:secret,tokenPath:join(state,'session.json')}))
      .then(async p=>{ if(disposed){await p.stop();throw new Error('DevEco connector stopped');} endpoint='http://127.0.0.1:'+p.port+'/v2';return p;})
      .catch(err=>{started=undefined;throw err;});
  }
  async function call(which,opts={}){
    await proxy();
    return fetch(endpoint+'/'+which,{redirect:'manual',headers:{authorization:'Bearer '+secret},signal:opts.signal??AbortSignal.timeout(12000)});
  }
  async function refresh(signal){
    return refreshing??=(async()=>{
      const status=await call('status',{signal});
      if(!status.ok)throw new Error('DevEco status unavailable');
      const s=await status.json();
      if(!s.logged_in){catalog=[];reg.replace?.(["deveco"]);return;}
      const answer=await call('models',{signal});
      if(!answer.ok)throw new Error('DevEco model list unavailable');
      catalog=modelsFrom(await answer.json(),endpoint);
      reg.replace?.(["deveco"]);
    })().finally(()=>{refreshing=undefined;});
  }
  const provider={
    ...createProvider({id:'deveco',name:'DevEco Code',models:[],api:openAICompletionsApi(),
      auth:{apiKey:{name:'DevEco local connector',async resolve({credential}){return credential?.key?{auth:{apiKey:credential.key},source:'DevEco'}:undefined;}}}}),
    getModels:()=>catalog
  };
  const profile={provider:'deveco',displayName:'DevEco Code',piProvider:provider,streamIdleTimeoutMs:180000,
    retryPolicy:resolveRetryPolicy(undefined,name),configuredMaxTokens:new Map(),modelErrors:new Map()};
  const adapter=new PiAiAdapter({profiles:()=>new Map([['deveco',profile]]),auth,resolveApiKey:async()=>{await proxy();return secret;}});
  const reg=ctx.llm.registerAdapter(['deveco'],adapter);
  ctx.effect(()=>()=>{disposed=true;reg?.();if(started)void started.then(p=>p.stop()).catch(()=>{});});
  const directory=ctx.llm.registerConfigurableProviders([{provider:'deveco',displayName:'DevEco Code',settingsNs:ns,settingsPath:[],declared:false}]);
  ctx.effect(()=>()=>directory?.());
  const discovery=ctx.llm.registerModelDiscovery(ns,async (r,signal)=>{
    if(r.provider && r.provider!=='deveco')return [];
    await refresh(signal);
    return catalog.map(({id,name,contextWindow,maxTokens,input})=>({id,name,contextWindow,maxTokens,inputModalities:input}));
  });
  if(typeof discovery==='function')ctx.effect(()=>discovery);
  ctx.inject(['webServer'],w=>{
    for(const action of ['status','login','logout','refresh','quota']){
      w.effect(()=>w.webServer.register({kind:'exact',path:path+action,handler:async(req,res)=>{
        if(!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress))return reply(res,403,{error:'loopback required'});
        if(action==='status'&&req.method!=='GET'||action!=='status'&&req.method!=='POST')return reply(res,405,{error:'method not allowed'});
        if(!localRequest(req))return reply(res,403,{error:'same origin required'});
        if(action!=='status'&&!sameProof(req.headers['x-dsh-deveco'],csrf))return reply(res,403,{error:'stale plugin session'});
        try{
          if(action==='login'){
            const result=await call('login'), url=new URL(result.headers.get('location')??'');
            if(result.status!==302||url.protocol!=='https:'||url.username||url.password||!/(^|\.)huawei\.com$/i.test(url.hostname))throw new Error();
            return reply(res,200,{url:url.href});
          }
          if(action==='logout'){
            const result=await call('logout');if(!result.ok)throw new Error();
            catalog=[];
            reg.replace?.(['deveco']);
            return reply(res,200,{ok:true});
          }
          if(action==='quota'){
            const result=await call('quota');
            if(!result.ok)return reply(res,result.status===401?401:502,{error:'DevEco quota unavailable'});
            return reply(res,200,await result.json());
          }
          if(action==='refresh')await refresh();
          const result=await call('status');if(!result.ok)throw new Error();
          const s=await result.json();
          return reply(res,200,{signedIn:s.logged_in===true,...(action==='status'?{csrf,reasoningCatalog:true,quotaSupported:true}:{}),models:catalog.map(m=>({id:m.id,contextWindow:m.contextWindow,maxTokens:m.maxTokens,reasoningEfforts:knownEfforts.filter(level=>m.thinkingLevelMap[level]!==null),defaultReasoningEffort:m.defaultReasoningEffort}))});
        }catch{return reply(res,503,{error:'DevEco operation unavailable'});}
      }}));
    }
  });
}
