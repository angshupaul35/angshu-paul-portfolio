const get = id => document.getElementById(id);
let size = 'Medium';
const bag = {Small:0, Medium:0, Large:0};
const money = amount => '₹' + amount.toLocaleString('en-IN');
document.querySelectorAll('.filters button').forEach(option => option.onclick = () => {
  document.querySelector('.filters [aria-pressed=true]').setAttribute('aria-pressed','false');
  option.setAttribute('aria-pressed','true');
  size = option.textContent;
});
document.querySelectorAll('.close').forEach(button => button.onclick = () => button.parentElement.close());
get('back').onclick = () => get('bag').close();
get('enlarge').onclick = () => get('photograph').showModal();
get('guide').onclick = () => get('sizes').showModal();
function renderBag(){
  get('items').replaceChildren();
  let quantity = 0;
  for(const [fit,count] of Object.entries(bag)){
    if(!count) continue;
    quantity += count;
    const row = document.createElement('div');
    row.className = 'bag-row';
    row.innerHTML = '<img src="images/watch.webp" alt=""><div>Nocturne · '+fit+'<p>'+count+' × ₹8,990</p></div><button class="plain" aria-label="Remove one '+fit+' watch">Remove</button>';
    row.querySelector('button').onclick = () => { bag[fit]--; renderBag(); get('back').focus(); };
    get('items').append(row);
  }
  get('total').textContent = quantity ? 'Subtotal  '+money(8990*quantity) : 'Your bag is empty.';
  get('bag-open').textContent = 'Bag ('+quantity+')';
}
get('bag-open').onclick = () => {renderBag(); get('bag').showModal();};
get('add').onclick = () => { bag[size]++; get('bag-open').click(); };
