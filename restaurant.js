// Each item has a name, category, description and price in rupees.
const dishes = [
  ['Prawn curry & appam','Seafood','Tiger prawns, roasted coconut and two lace-edged appams',420],
  ['Malabar stew','Vegetarian','Garden vegetables, green cardamom and coconut milk',260],
  ['Pepper fish fry','Seafood','Seer fish with black pepper, lime and shallots',390],
  ['Banana leaf rice','Vegetarian','Steamed rice, seasonal thoran, sambar and pickle',240],
  ['Lime soda','Drinks','Fresh lime, mint and sparkling water',90],
  ['Tender coconut cooler','Drinks','Coconut water, lime zest and fresh coconut',140]
];
const find = selector => document.querySelector(selector);
let category = 'All';
const count = dishes.map(() => 0);
const order = find('#order');
function renderMenu(){
  const qty = count.reduce((a,b) => a+b,0);
  const total = count.reduce((sum,n,i) => sum + n*dishes[i][3],0);
  find('#show-order').textContent = 'Order (' + qty + ')';
  find('#review').hidden = !qty;
  find('#review').textContent = 'Review order · ₹' + total;
  find('#dishes').replaceChildren();
  find('#order-list').replaceChildren();
  dishes.forEach(([name,group,description,price],i) => {
    const row = document.createElement('div');
    row.className = 'dish';
    row.innerHTML = '<div><strong>'+name+'</strong><p>'+description+'</p></div><div class="amount">₹'+price+'</div>';
    const adjust = document.createElement('div');
    adjust.className = 'step';
    adjust.innerHTML = '<button aria-label="Remove one '+name+'">−</button><span>'+count[i]+'</span><button aria-label="Add one '+name+'">+</button>';
    adjust.firstChild.disabled = !count[i];
    adjust.firstChild.onclick = () => change(-1);
    adjust.lastChild.onclick = () => change(1);
    function change(delta){
      count[i] = Math.max(0,count[i]+delta);
      find('#order .message').textContent = '';
      renderMenu();
      const panel = order.open ? order : find('#dishes');
      const next = panel.querySelector('[aria-label="'+(delta<0 && count[i]?'Remove':'Add')+' one '+name+'"]');
      (next || order.querySelector('.close')).focus({preventScroll:true});
    }
    row.append(adjust);
    if (order.open && count[i]) find('#order-list').append(row);
    else if (category === 'All' || group === category) find('#dishes').append(row);
  });
  const summary = document.createElement('strong');
  summary.textContent = qty ? 'Total ₹'+total : 'Your order is empty. Choose a dish from the menu.';
  find('#order-list').append(summary);
  find('#copy-order').hidden = !qty;
}
document.querySelectorAll('.filters button').forEach(btn => btn.onclick = () => {
  find('.filters [aria-pressed=true]').setAttribute('aria-pressed','false');
  btn.setAttribute('aria-pressed','true');
  category = btn.textContent;
  renderMenu();
});
find('#show-order').onclick = find('#review').onclick = () => {
  find('#order .message').textContent = '';
  order.showModal();
  renderMenu();
};
order.onclose = renderMenu;
find('#copy-order').onclick = async () => {
  const summary = dishes.map(([name],i) => count[i] ? count[i]+' × '+name : '').filter(Boolean).join(', ') + ' · ' + find('#order-list > strong').textContent;
  try {
    await navigator.clipboard.writeText(summary);
    find('#order .message').textContent = 'Order summary copied.';
  } catch {find('#order .message').textContent = summary;}
};
document.querySelectorAll('.close').forEach(btn => btn.onclick = () => btn.parentElement.close());
const date = find('[type=date]');
find('#reserve').onclick = () => {
  const today = new Date();
  date.min = new Date(today - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  find('#visit').showModal();
};
find('form').oninput = () => find('#visit .message').textContent = '';
find('form').onsubmit = event => {
  event.preventDefault();
  const formatted = new Date(date.value+'T12:00:00').toLocaleDateString('en-IN',{dateStyle:'long'});
  find('#visit .message').textContent = 'Hello Ila Kitchen, could I reserve a table for '+find('[type=number]').value+' on '+formatted+' at '+find('select').value+'?';
};
renderMenu();
