const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync('docs/index.html','utf8')
const script = html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'))
new Function(script)
const run = new Function('document',script.split('/*INIT*/')[0]+';return {base,paint,toolbar,assets}')
const {base,paint,toolbar,assets}=run({getElementById:()=>({addEventListener(){}}),addEventListener(){}})
assert.equal(assets.length,4)
for(const layout of ['left','right','top','bottom']){
 for(const mode of ['click','auto','hover']){
  for(let a=0;a<base.items.length;a++){
   const media={},steps={}
   const el={querySelector:q=>q==='.media'?media:steps,querySelectorAll:()=>[]}
   paint({el,a,i:0,b:{...base,layout,mode}})
   assert.ok(media.innerHTML.includes(assets[base.items[a].src]))
   assert.equal(steps.innerHTML.match(/aria-hidden="true" inert/g).length,base.items.length-1)
   assert.ok(steps.innerHTML.includes('<div>'+base.items[a].text))
  }
 }
}
assert.ok(toolbar(0,base).includes('Контент'))
console.log('OK')
