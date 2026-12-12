window.__ModuleLoader__.load({
 id:'dsh-connect-deveco',
 factory(require){
  const React=require('react'), h=React.createElement;
  const path='/plugins/dsh-connect-deveco/';
  async function call(action,signal,csrf){
   const r=await fetch(path+action,{method:action==='status'?'GET':'POST',cache:'no-store',credentials:'same-origin',headers:action==='status'?{}:{'X-DSH-Deveco':csrf},signal});
   if(!r.ok)throw new Error(r.status===403?'\u64cd\u4f5c\u672a\u83b7\u6388\u6743\uff0c\u8bf7\u91cd\u65b0\u6253\u5f00\u63d2\u4ef6\u914d\u7f6e\u540e\u91cd\u8bd5\u3002':'DevEco \u8bf7\u6c42\u5931\u8d25\uff08HTTP '+r.status+'\uff09\u3002');
   return r.json();
  }
  function Card(){
   const [state,show]=React.useState(null),[error,setError]=React.useState(''),[busy,setBusy]=React.useState(false),[link,setLink]=React.useState('');
   const request=React.useRef(null);
   const proof=React.useRef(null);
   const [quota,setQuota]=React.useState(null),[quotaError,setQuotaError]=React.useState(''),[quotaBusy,setQuotaBusy]=React.useState(false);
   const quotaRequest=React.useRef(null);
   React.useEffect(()=>{const c=new AbortController();call('status',c.signal).then(s=>{proof.current=s.csrf;show(s);}).catch(e=>{if(!c.signal.aborted)setError(e.message);});return()=>{c.abort();request.current?.abort();};},[]);
   async function loadQuota(){
    if(!proof.current||quotaRequest.current)return;
    const c=new AbortController();quotaRequest.current=c;setQuotaBusy(true);setQuotaError('');
    try{const s=await call('quota',c.signal,proof.current);if(!c.signal.aborted)setQuota(s.windows);}
    catch{if(!c.signal.aborted){setQuota(null);setQuotaError('\u6682\u65f6\u65e0\u6cd5\u8bfb\u53d6\u8d26\u53f7\u989d\u5ea6');}}
    finally{if(quotaRequest.current===c){quotaRequest.current=null;setQuotaBusy(false);}}
   }
   React.useEffect(()=>{
    if(state?.signedIn)void loadQuota();
    else{setQuota(null);setQuotaError('');}
    return()=>{const active=quotaRequest.current;quotaRequest.current=null;active?.abort();setQuotaBusy(false);};
   },[state?.signedIn]);
   async function action(which){
    if(request.current||!proof.current)return;
    let win;
    if(which==='login'){win=window.open('about:blank','_blank');if(win)win.opener=null;}
    const c=new AbortController();request.current=c;setBusy(true);setError('');
    try{
     const s=await call(which,c.signal,proof.current);
     if(which==='login'){
       setLink(s.url);if(win)win.location.replace(s.url);
     } else if(which==='logout'){setLink('');show({signedIn:false,models:[]});}
     else {show(s);if(s.signedIn)setLink('');}
    }catch(e){if(win&&!win.closed)win.close();if(!c.signal.aborted)setError(e.message);}
    finally{request.current=null;if(!c.signal.aborted)setBusy(false);}
   }
   return h('section',{'aria-label':'DevEco Code'},
    h('h3',null,'DevEco Code'),h('p',{role:'status'},state?.signedIn?'已连接华为账号':state?'未登录':'正在读取连接状态'),
    h('p',null,'使用华为账号授权。登录完成后点击刷新模型；既有默认模型不会改变。'),
    h('button',{type:'button',disabled:busy||!proof.current||state?.signedIn,onClick:()=>void action('login')},'登录华为账号'),' ',
    h('button',{type:'button',disabled:busy||!proof.current,onClick:()=>void action('refresh')},'刷新模型'),' ',
    h('button',{type:'button',disabled:busy||!proof.current||!state?.signedIn,onClick:()=>{if(window.confirm('退出此插件的华为账号？'))void action('logout');}},'退出登录'),
    link&&h('p',null,h('a',{href:link,rel:'noreferrer noopener',target:'_blank'},'在浏览器继续授权')),
    error&&h('p',{role:'alert'},error),
    state?.signedIn&&h('section',{'aria-label':'Token \u8d26\u53f7\u989d\u5ea6'},
     h('strong',null,'Token \u8d26\u53f7\u989d\u5ea6'),' ',
     h('button',{type:'button',disabled:quotaBusy||busy,onClick:()=>void loadQuota()},quotaBusy?'\u8bfb\u53d6\u4e2d\u2026':'\u5237\u65b0\u989d\u5ea6'),
     quotaError&&h('p',{role:'status'},quotaError),
     quota?.length===0&&h('p',null,'\u534e\u4e3a\u672a\u8fd4\u56de\u53ef\u7528\u989d\u5ea6'),
     quota?.length>0&&h('ul',null,...quota.map(q=>h('li',{key:q.period},
       ({hourly:'\u5f53\u524d\u5468\u671f',weekly:'\u5468\u989d\u5ea6',monthly:'\u6708\u989d\u5ea6'})[q.period]+': '+
       '\u5269\u4f59 '+q.remaining.toLocaleString()+' ('+(100*q.remaining/q.total).toFixed(1)+'%)',
       ' / \u603b\u989d '+q.total.toLocaleString()+' / \u5df2\u7528 '+q.used.toLocaleString(),
       q.reset?' / \u91cd\u7f6e '+(Number.isFinite(Date.parse(q.reset.replace(' ','T')+(/(?:Z|[+-]\d\d:\d\d)$/.test(q.reset)?'':'Z')))?new Date(q.reset.replace(' ','T')+(/(?:Z|[+-]\d\d:\d\d)$/.test(q.reset)?'':'Z')).toLocaleString():q.reset):'')))),
    state?.models?.length>0&&h('ul',null,...state.models.map(m=>h('li',{key:m.id},m.id,m.reasoningEfforts?.length?' | \u601d\u8003\u5f3a\u5ea6\uff1a'+m.reasoningEfforts.join(' / ')+(m.defaultReasoningEffort?'\uff08\u4e0a\u6e38\u9ed8\u8ba4 '+m.defaultReasoningEffort+'\uff09':''):''))));
  }
  function apply(ctx){
   const names=[['plugins.bundle.config','dsh-connect-deveco'],['plugins.row.config','dsh-connect-deveco#dsh-connect-deveco']];
   for(const [slot,key] of names)ctx.effect(()=>ctx.slots.inject(slot,()=>ctx.slots.register({name:slot,key,priority:30},Card)));
  }
  return {name:'dsh-connect-deveco',inject:['slots'],apply};
 }
});
