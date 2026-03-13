const button = document.getElementById('downloadBtn');
const icon = document.getElementById('btnIcon');
const text = document.getElementById('btnText');
const dot = document.querySelector('.orbit-dot');

const timings = {
  collapse: 540,
  orbitDelay: 240,
  orbit: 2300,
  expand: 580,
};

let busy = false;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function playDownload() {
  if (busy) return;
  busy = true;
  button.disabled = true;
  button.classList.remove('expanding', 'done');
  icon.className = 'fa-solid fa-download';
  text.textContent = 'Download';
  dot.style.opacity = '0';
  dot.style.transform = 'rotate(-90deg) translateX(25.5px)';

  await wait(80);
  button.classList.add('loading');

  await wait(timings.collapse);
  dot.style.opacity = '1';
  await wait(timings.orbitDelay);

  const orbit = dot.animate(
    [
      { transform: 'rotate(-90deg) translateX(25.5px)' },
      { transform: 'rotate(270deg) translateX(25.5px)' },
    ],
    {
      duration: timings.orbit,
      easing: 'cubic-bezier(.55,.08,.45,.92)',
      iterations: 1,
    },
  );

  await orbit.finished;
  dot.style.opacity = '0';

  button.classList.remove('loading');
  button.classList.add('expanding');
  await wait(timings.expand);
  icon.className = 'fa-solid fa-check';
  text.textContent = 'Open File';
  button.classList.remove('expanding');
  button.classList.add('done');
  button.disabled = false;
  busy = false;
}

button.addEventListener('click', playDownload);
