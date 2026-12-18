// Local time in Chicago, shown in the header
const timeEl = document.getElementById('chi-time');
const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit' });
const tick = () => { timeEl.textContent = ' · ' + fmt.format(new Date()).toLowerCase(); };
tick();
setInterval(tick, 15000);


// Light up the stop for the section you're reading
const stops = [...document.querySelectorAll('.line a')];
const targets = stops.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;
        stops.forEach(a => a.classList.toggle('here', a.getAttribute('href') === '#' + e.target.id));
    });
}, { rootMargin: '-40% 0px -55% 0px' });
targets.forEach(t => t && spy.observe(t));

// Summertime map: album-cover tooltip
const fig = document.querySelector('.dots')?.closest('figure');
const tip = fig?.querySelector('.tip');
if (fig && tip) {
    const img = tip.querySelector('img'), name = tip.querySelector('b'), album = tip.querySelector('i');
    fig.addEventListener('mouseover', e => {
        const dot = e.target.closest('circle');
        if (!dot) return;
        name.textContent = dot.dataset.p;
        album.textContent = dot.dataset.al || '';
        if (dot.dataset.img) { img.src = dot.dataset.img; img.hidden = false; } else { img.hidden = true; }
        tip.hidden = false;
    });
    fig.addEventListener('mousemove', e => {
        if (tip.hidden) return;
        const box = fig.getBoundingClientRect();
        let x = e.clientX - box.left + 16, y = e.clientY - box.top + 16;
        if (x + tip.offsetWidth > box.width) x = e.clientX - box.left - tip.offsetWidth - 16;
        tip.style.left = x + 'px';
        tip.style.top = y + 'px';
    });
    fig.addEventListener('mouseout', e => { if (e.target.closest('circle')) tip.hidden = true; });
}

// Hovering the Porgy and Bess sleeve highlights its recording on the map
const sleeve = document.querySelector('.sleeve');
const ring = document.getElementById('ring-porgy');
if (sleeve && ring) {
    sleeve.addEventListener('mouseenter', () => ring.classList.add('lit'));
    sleeve.addEventListener('mouseleave', () => ring.classList.remove('lit'));
}
