const form = document.getElementById('filters');
const names = {combined:'All sources', individual:'Per source', frcnn:'Faster R-CNN', paa:'PAA', retina:'RetinaNet',
  gdino:'MM-Grounding-DINO', frozen:'Frozen', nikon:'NOD Nikon', sony:'NOD Sony', raod:'RAOD',
  praw:'PASCAL RAW', zurich:'Zurich', loggamma:'Log + gamma', gamma1:'One gamma', gamma2:'Two gammas',
  gamma5:'Five gammas', log:'Log', linear:'Linear', raw:'RAW', srgb:'sRGB', rggb:'RGGB'};
const citations = {combined:'Pooled CSV',individual:'Single-source CSV',table2:'Table 2',table4:'Table 4',gdino_csv:'Grounding CSV'};
for (const [k,v] of Object.entries({model:'Detector', val:'Validation', method:'Mapping', bits:'Bits', source:'Record'})) {
  const label = document.createElement('label');
  label.textContent = v;
  const select = document.createElement('select');
  select.name = k;
  select.add(new Option('Any',''));
  for(const x of new Set(reported.map(r=>r[k]))) {
    const title = k==='source' ? citations[x] : (names[x]||x);
    const selected = (k==='val' && x==='combined') || (k==='method' && x==='loggamma') || (k==='source' && x==='combined');
    select.add(new Option(title, x, selected, selected));
  }
  label.append(select);
  form.append(label);
}
const clear = document.createElement('button');
clear.type='button';
clear.textContent='Show all';
form.append(clear);
clear.onclick = () => {
  for(const el of form.querySelectorAll('select')) el.value='';
  render();
};
form.onchange = render;
function render() {
  const criteria = [...new FormData(form)];
  const visible = reported.filter(r=>criteria.every(([k,v])=>v==='' || String(r[k])===v));
  const body = document.getElementById('rows');
  body.replaceChildren();
  for (const r of visible) {
    const row = body.insertRow();
    const metrics = [r.mAP,r.AP50,r.AP75,r.AP95].map(v=> v===null?'n/a':v.toFixed(3));
    for (const text of [names[r.model], r.bits, ...metrics, names[r.method], names[r.input], names[r.train], names[r.val], citations[r.source]]) {
      row.insertCell().textContent=text;
    }
  }
  document.getElementById('count').textContent = visible.length===0 ? 'No matching records. Try another filter.' :
    visible.length+' of '+reported.length+' records. AP is shown on a 0 to 1 scale. Scroll for all columns.';
}
render();
