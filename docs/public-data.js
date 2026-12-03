/* Fixed, read-only public feeds. No personal values in requests. */
const RWPublicData=(()=>{
  const owner='ktj112511251125112511251125-web';
  const urls=Object.freeze({v20:Object.freeze([`https://raw.githubusercontent.com/${owner}/robust-v20-app-data/main/latest.json`]),rates:Object.freeze([`https://${owner}.github.io/ratepick/data/rates.json`,`https://raw.githubusercontent.com/${owner}/ratepick/main/site/data/rates.json`])});
  async function get(kind,fetcher=globalThis.fetch){
    if(!Object.hasOwn(urls,kind))throw Error('Unsupported public feed');
    let last;
    for(const url of urls[kind]){try{
      const r=await fetcher(url,{method:'GET',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(30000)});
      if(!r.ok)throw Error('HTTP '+r.status);
      const j=await r.json();
      if(!j||typeof j!=='object'||Array.isArray(j))throw Error('Invalid JSON');
      if(kind==='rates'&&(!j.sources||typeof j.sources!=='object'||Array.isArray(j.sources)||!Object.keys(j.sources).length||!Object.values(j.sources).every(s=>s&&typeof s==='object'&&Array.isArray(s.rows))))throw Error('Invalid rates schema');
      return j;
    }catch(e){last=e;}}
    throw Error('공개 데이터 조회 실패: '+(last?.message||'unknown'));
  }
  return Object.freeze({get,urls});
})();
if(typeof module!=='undefined'&&module.exports)module.exports=RWPublicData;
