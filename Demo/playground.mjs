import {capabilities, icons, listings, maxBytes, metrics, themes, validateApp} from '../sdk/manifest.mjs';

import {operations} from '../sdk/scopes.mjs';
const get = id => document.getElementById(id);
const source = get('source');
const dialog = document.querySelector('dialog');
const staged = new Set();
const sample = {chapter:'3', progress:'42%', vehicles:'12', funds:'$28,450'};
const effects = {
  health:'Restore health to full.',
  armour:'Refill the armour meter.',
  refuelVehicles:'Fill the tanks of all 12 sample vehicles.',
  mapReveal:'Reveal the covered areas of the map.',
  relationship:'Raise the relationship meter to its maximum.',
};
let example, pending, app;

function field(list, label, value) {
  const row = document.createElement('div');
  const term = document.createElement('dt');
  const detail = document.createElement('dd');
  term.textContent = label;
  detail.textContent = value;
  row.append(term, detail);
  list.append(row);
}
for (const [key, items] of Object.entries({actions:Object.keys(capabilities), metrics:Object.keys(metrics), icon:icons, theme:themes, listing:listings})) {
  field(get('options'), key, items.join(', '));
}

function showActions() {
  const list = get('actions');
  list.replaceChildren();
  for (const key of app.actions) {
    const button = document.createElement('button');
    const state = document.createElement('span');
    const active = staged.has(key);
    button.dataset.key = key;
    state.textContent = active ? 'Staged · Remove' : 'Review →';
    button.append(capabilities[key], state);
    button.onclick = () => {
      if (staged.delete(key)) return showActionsAndFocus(key);
      pending = key;
      get('review').textContent = capabilities[key];
      const operation=operations[key];
      get('effect').textContent = effects[key]+' '+operation.scope+' · Shared with '+operation.apps.join(', ');
      dialog.querySelector('[value="stage"]').textContent=operation.caution?'Review effects':'Stage action';
      dialog.returnValue = 'cancel';
      dialog.showModal();
    };
    list.append(button);
  }
  get('staged').textContent = staged.size + (staged.size === 1 ? ' action staged' : ' actions staged');
  get('clear').disabled = !staged.size;
  get('clear').parentElement.hidden = !app.actions.length;
}
function showActionsAndFocus(key) {
  showActions();
  const buttons = [...get('actions').children];
  (buttons.find(button => button.dataset.key === key) || buttons[0])?.focus({preventScroll:true});
}
dialog.onclose = () => {
  if (pending && dialog.returnValue === 'stage') {
    const button=dialog.querySelector('[value="stage"]');
    if(button.textContent==='Review effects'){
      get('effect').textContent=operations[pending].caution;
      button.textContent='Yes, stage change';
      dialog.returnValue='cancel';
      dialog.showModal();
      return;
    }
    staged.add(pending);
    showActionsAndFocus(pending);
  }
  pending = undefined;
};
get('clear').onclick = () => {
  staged.clear();
  showActionsAndFocus();
};

function update() {
  staged.clear();
  pending = undefined;
  if (dialog.open) dialog.close();
  const bytes = new TextEncoder().encode(source.value).length;
  get('size').textContent = bytes.toLocaleString('en-US') + ' B / 16 KiB';
  app = undefined;
  try {
    if (bytes > maxBytes) throw Error('Keep the manifest at or below 16 KiB.');
    app = validateApp(JSON.parse(source.value));
    get('status').textContent = 'Valid manifest';
  } catch (error) {
    get('status').textContent = error instanceof SyntaxError ? 'Check the JSON syntax. ' + error.message : error.message;
  }
  source.setAttribute('aria-invalid', String(!app));
  get('copy-json').disabled = get('format').disabled = !app;
  get('empty').hidden = !!app;
  const preview = get('app');
  preview.hidden = !app;
  get('listing').disabled = !app;
  if (!app) return;
  get('listing').value = app.listing ?? 'app';
  preview.dataset.theme = app.theme;
  get('symbol').setAttribute('href', '#' + app.icon);
  for (const id of ['name','description']) get(id).textContent = app[id];
  get('address').textContent = app.id;
  const list = get('metrics');
  list.replaceChildren();
  for (const key of app.metrics) field(list, metrics[key], sample[key]);
  showActions();
}

get('listing').onchange = event => {
  if (!app) return;
  source.value = JSON.stringify({...app, listing:event.target.value}, null, 2);
  update();
};
source.oninput = update;
get('restore').onclick = () => {
  source.value = example;
  update();
};
get('format').onclick = () => {
  source.value = JSON.stringify(app, null, 2);
  update();
};
get('copy-json').onclick = async () => {
  const text = source.value;
  try {
    await navigator.clipboard.writeText(text);
    if (source.value === text) get('status').textContent = 'JSON copied';
  } catch {
    if (source.value !== text) return;
    source.select();
    get('status').textContent = 'JSON selected. Use your device’s Copy command.';
  }
};

try {
  const response = await fetch('./road-trip/vice.app.json');
  if (!response.ok) throw Error();
  example = await response.text();
  get('restore').disabled = false;
  if (!source.value) get('restore').click();
} catch {
  if (!source.value) get('status').textContent = 'Example unavailable. Paste a manifest to get started.';
}
