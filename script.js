const $ = id => document.getElementById(id);
let filter = 'all';

function showPlaces() {
  const q = $('search').value.toLowerCase();
  let count = 0;
  document.querySelectorAll('article[data-c]').forEach(a => {
    const show = (filter === 'all' || a.dataset.c === filter) && a.textContent.toLowerCase().includes(q);
    a.hidden = !show;
    if (show) count++;
  });
  $('none').hidden = count > 0;
}
document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
  document.querySelector('.on').classList.remove('on');
  b.classList.add('on');
  filter = b.dataset.f;
  showPlaces();
});
$('search').oninput = showPlaces;

$('calc').onsubmit = e => {
  e.preventDefault();
  const cost = $('people').value * $('days').value * $('style').value;
  $('total').textContent = 'Estimated cost: ₹' + cost.toLocaleString('en-IN');
};

$('date').min = new Date().toLocaleDateString('en-CA');
$('enquiry').onsubmit = e => {
  e.preventDefault();
  $('msg').textContent = 'Thanks, ' + $('name').value + '. This is a demo, so nothing was sent.';
  e.target.reset();
};
$('year').textContent = new Date().getFullYear();
