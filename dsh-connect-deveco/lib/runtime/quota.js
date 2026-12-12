import { randomUUID } from 'node:crypto';
import { envFetch } from './env-fetch.js';
const endpoint='https://cn.devecostudio.huawei.com/sse/codeGenie/queryUsageQuota';
const windows=[['hourly','userHourly'],['weekly','userWeekly'],['monthly','userMonthly']];
const count=v=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0;
export function parseQuota(value){
 const rows=[];
 for(const [period,field] of windows){
  const window=value?.data?.[field];
  if(window?.enabled!==true||!window.usage||typeof window.usage!=='object'||Array.isArray(window.usage))continue;
  // Match the official /usage view: the first published entry for each enabled window.
  const entry=Object.values(window.usage)[0];
  if(!entry||![entry.total,entry.used,entry.remaining].every(count)||entry.total===0||entry.remaining>entry.total)continue;
  const when=window.nextResetTime;
  // Copy only a timestamp-shaped value; never forward any other vendor fields.
  const reset=typeof when==='string'&&/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(?::\d\d(?:\.\d{1,9})?)?(?:Z|[+-]\d\d:\d\d)?$/.test(when)?when:null;
  rows.push({period,total:entry.total,used:entry.used,remaining:entry.remaining,reset});
 }
 return rows;
}
export async function readAccountQuota(token,fetcher=envFetch){
 const r=await fetcher(endpoint,{method:'POST',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(6000),headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','Chat-Id':randomUUID().replace(/-/g,''),lang:'en'},body:'{}'});
 if(!r.ok)throw new Error('DevEco quota request failed');
 const body=await r.text();
 if(Buffer.byteLength(body)>65536)throw new Error('DevEco quota response too large');
 return parseQuota(JSON.parse(body));
}
