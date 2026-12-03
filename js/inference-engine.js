// Forward Chaining: aturan aktif jika seluruh fakta pada bagian IF tersedia.
function runForwardChaining(selectedFacts,rules){
 const facts=new Set(selectedFacts),firedRules=[];
 rules.forEach(rule=>{
  if(rule.if.every(code=>facts.has(code))){
   firedRules.push({id:rule.id,requiredFacts:[...rule.if],conclusion:rule.then,explanation:rule.explanation});
  }
 });
 return {selectedFacts:[...facts],firedRules,conclusions:firedRules.map(rule=>rule.conclusion)};
}