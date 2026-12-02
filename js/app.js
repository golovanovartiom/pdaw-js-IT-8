let count = 0;

const MIN = 0;
const MAX = 5;
const PRICE = 60;

const countEl = document.getElementById('count');
const totalEl = document.getElementById('total');
const minusBtn = document.getElementById('minus');
const plusBtn = document.getElementById('plus');
const resetBtn = document.getElementById('reset');
const discountEl = document.getElementById('discount');
const maxMsgEl = document.getElementById('maxMsg');

function update() {
  let total = count * PRICE;

  if (count >= 3) {
    total = total * 0.9;
    discountEl.style.display = 'block';
  } else {
    discountEl.style.display = 'none';
  }

  countEl.textContent = count;
  totalEl.textContent = Math.round(total);

  if (count === MIN) {
    minusBtn.classList.add('gray');
  } else {
    minusBtn.classList.remove('gray');
  }

  if (count === MAX) {
    plusBtn.classList.add('gray');
    maxMsgEl.style.display = 'block';
  } else {
    plusBtn.classList.remove('gray');
    maxMsgEl.style.display = 'none';
  }
}

function increase() {
  if (count < MAX) {
    count++;
    update();
  }
}

function decrease() {
  if (count > MIN) {
    count--;
    update();
  }
}

plusBtn.addEventListener('click', increase);
minusBtn.addEventListener('click', decrease);

resetBtn.addEventListener('click', function () {
  count = 0;
  update();
});

// Bonus: săgeți ↑ și ↓
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    increase();
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    decrease();
  }
});

update();
