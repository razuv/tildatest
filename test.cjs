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
const nodes = {head:{},quick:{},modal:{
  addEventListener(){},showModal(){this.open=true},querySelector(){return null},focus(){}
}}
const ui = new Function('document',script.split('/*INIT*/')[0]+';return {header,moreMenu,panel,library,nativeIcons}')({
  getElementById:id=>nodes[id],addEventListener(){}
})
ui.header()
const controls = nodes.head.innerHTML+nodes.quick.innerHTML+toolbar(0,base)
const button = label=>controls.split('<button ').find(b=>b.includes('aria-label="'+label+'"')).split('>')[0]
for(const label of ['Опубликовать','Мои сайты','Настройки страницы','ZERO','Vibe','Действия','Избранное','Лид','Варианты заголовка']){
  assert.match(button(label), /aria-disabled="true"/)
  assert.doesNotMatch(button(label), /onclick/)
}
for(const label of ['Настройки','Контент','Варианты блока','Предпросмотр','Телефон','Компьютер','Ещё','Добавить блок']) assert.match(button(label), /onclick/)
ui.moreMenu()
assert.doesNotMatch(nodes.modal.innerHTML,/onclick/)
ui.panel(0,0)
assert.match(nodes.modal.innerHTML,/Расположение элементов/)
ui.panel(0,1)
assert.match(nodes.modal.innerHTML,/Заголовок блока/)
ui.library(0)
assert.match(nodes.modal.innerHTML,/insertBlock/)
for(const svg of Object.values(ui.nativeIcons)) assert.doesNotMatch(svg,/undefined|<script/)
console.log('OK')
