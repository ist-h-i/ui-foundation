export function integrationUrl(path:string) {
  const query=new URLSearchParams(location.search);
  const params=new URLSearchParams();
  for(const key of ['dir','lang','profile','actor']) if(query.has(key))params.set(key,query.get(key)!);
  return '/catalog/integration/'+path+(params.size?'?'+params:'');
}
