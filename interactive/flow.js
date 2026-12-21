'use strict';
const PUBLIC=false;
const plot = document.querySelector('svg');
function draw() {
  const groups = new Map();
  for (const step of document.querySelector('input:checked').value.split(',').map(Number)) {
    groups.set(step, (groups.get(step) || 0) + 1);
  }
  let sums = [0];
  for (const [length, n] of groups) {
    sums = sums.flatMap(s => Array.from({length:n+1}, (_, k) => s + (n-2*k)*length));
  }
  const positive = sums.filter(x => x>0).sort((a,b)=>a-b);
  const unique = [...new Set(positive)];
  const zero = sums.filter(x => x===0).length;
  plot.innerHTML = '<line x1="8" y1="74" x2="332" y2="74"/>';
  for (const x of unique) {
    const count = positive.filter(s => s===x).length;
    const cx = 10 + x*18;
    plot.innerHTML += '<text x="'+cx+'" y="94">'+x+'</text>';
    for (let i=0; i<count; i++) {
      plot.innerHTML += '<circle cx="'+cx+'" cy="'+(61-18*i)+'" r="7" class="'+(count>1?'multiple':'')+'"/>';
    }
  }
  plot.setAttribute('aria-label', 'Positive sums with repetitions: '+positive.join(', '));
  document.querySelector('output').textContent = unique.length+' distinct positive sums. Of the '+
    sums.length+' choices, '+zero+' give zero. The minimum width is ('+sums.length+' − '+zero+') / 2 = '+
    positive.length+'. The theorem also requires at least '+(positive.length+1)+' terms are needed.';
}
document.querySelector('fieldset').addEventListener('change',draw);
draw();
if (PUBLIC) {
  try {
    const theme = parent.document.documentElement.dataset.theme;
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {
    // An embedded standalone figure can have a cross-origin parent.
  }
  document.getElementById('proof').href = '../../read/#proof-thm:width';
  if (new URLSearchParams(location.search).has('embed')) {
    document.body.classList.add('embed');
    new ResizeObserver(() => parent.postMessage(
      {plateHeight: document.body.offsetHeight}, location.origin
    )).observe(document.querySelector('main'));
  }
}
