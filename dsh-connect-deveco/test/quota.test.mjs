import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseQuota,readAccountQuota } from '../lib/runtime/quota.js';
const raw={data:{userHourly:{enabled:true,nextResetTime:'2026-12-13 00:00:00',usage:{tokens:{total:500000000,used:1700000,remaining:498300000}}},userWeekly:{enabled:false,usage:{tokens:{total:100,used:5,remaining:95}}},userMonthly:{enabled:true,usage:{tokens:{total:100,used:100,remaining:0}}}}};
test('quota parses enabled windows and preserves zero and vendor remaining',()=>{
 assert.deepEqual(parseQuota(raw),[{period:'hourly',total:500000000,used:1700000,remaining:498300000,reset:'2026-12-13 00:00:00'},{period:'monthly',total:100,used:100,remaining:0,reset:null}]);
 assert.deepEqual(parseQuota({data:{userHourly:{enabled:true,usage:{token:{total:10,used:2}}}}}),[]);
});
test('account quota uses fixed Huawei HTTPS without following redirects',async()=>{
 const got=await readAccountQuota('fake-only',async(url,o)=>{
  assert.equal(url,'https://cn.devecostudio.huawei.com/sse/codeGenie/queryUsageQuota');
  assert.equal(o.method,'POST');assert.equal(o.redirect,'error');assert.equal(o.body,'{}');
  assert.equal(o.headers.Authorization,'Bearer fake-only');assert.match(o.headers['Chat-Id'],/^[a-f0-9]{32}$/);
  return Response.json(raw);
 });
 assert.equal(got.length,2);
 await assert.rejects(readAccountQuota('fake-only',()=>new Response('',{status:401})),/quota request failed/);
});
