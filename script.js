const yesBtn = document.getElementById('yesBtn');
const confirmBtn = document.getElementById('confirmBtn');
const confirmBtn2 = document.getElementById('confirmBtn2');
const noBtn = document.getElementById('noBtn');
const card1 = document.getElementById('card-1');
const card2 = document.getElementById('card-2');
const card3 = document.getElementById('card-3');
const card4 = document.getElementById('card-4');
const acceptBtn = document.getElementById('acceptBtn');
const backTo1 = document.getElementById('backTo1');
const backTo2 = document.getElementById('backTo2');
const backTo3 = document.getElementById('backTo3');

/* ---------------------------------------
   Card 1: static "No" button that flips to "Yes"
--------------------------------------- */

let flipped = false;

function flipNoToYes(){
  if (flipped) return;
  flipped = true;

  noBtn.classList.add('flip-animate');

  setTimeout(() => {
    noBtn.textContent = 'Yes';
    noBtn.classList.add('flipped');
  }, 250);

  setTimeout(() => {
    noBtn.classList.remove('flip-animate');
    goToCard2();
  }, 500);
}

function goToCard2(){
  card1.style.display = 'none';
  card2.style.display = 'block';
}

noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  flipNoToYes();
});

yesBtn.addEventListener('click', goToCard2);

backTo1.addEventListener('click', () => {
  flipped = false;
  noBtn.textContent = 'No';
  noBtn.classList.remove('flipped');

  card2.style.display = 'none';
  card1.style.display = 'block';
});

backTo2.addEventListener('click', () => {
  card3.style.display = 'none';
  card2.style.display = 'block';
});

backTo3.addEventListener('click', () => {
  result4.classList.remove('show');
  acceptBtn.style.display = 'inline-block';

  card4.style.display = 'none';
  card3.style.display = 'block';
});

/* ---------------------------------------
   Card 2: date + dynamic time slot selection
--------------------------------------- */

const dateInput = document.getElementById('dateInput');
const timeSlots = document.getElementById('timeSlots');

dateInput.min = new Date().toISOString().split('T')[0];

let selectedTime = null;

const weekendTimes = ['12:00PM', '3:00PM', '7:00PM', '9:00PM'];
const weekdayTimes = ['5:30PM', '7:30PM', '9:30PM'];

function isWeekend(dateStr){
  const [year, month, day] = dateStr.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  const dayOfWeek = d.getDay(); // 0 = Sunday, 6 = Saturday
  return dayOfWeek === 0 || dayOfWeek === 6;
}

function renderTimeSlots(){
  selectedTime = null;
  timeSlots.innerHTML = '';

  if (!dateInput.value){
    timeSlots.innerHTML = '<p class="slots-hint">Pick a date first</p>';
    checkCard2Ready();
    return;
  }

  const times = isWeekend(dateInput.value) ? weekendTimes : weekdayTimes;

  times.forEach(time => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'slot';
    btn.dataset.time = time;
    btn.textContent = time;

    btn.addEventListener('click', () => {
      document.querySelectorAll('.slot').forEach(s => s.classList.remove('selected'));
      btn.classList.add('selected');
      selectedTime = time;
      checkCard2Ready();
    });

    timeSlots.appendChild(btn);
  });

  checkCard2Ready();
}

dateInput.addEventListener('change', renderTimeSlots);

function checkCard2Ready() {
  confirmBtn.disabled = !(dateInput.value && selectedTime);
}

confirmBtn.addEventListener('click', () => {
  card2.style.display = 'none';
  card3.style.display = 'block';
});

/* ---------------------------------------
   Card 3: activity selection -> Card 4
--------------------------------------- */

const eventButtons = document.querySelectorAll('.event-btn');

let selectedEvent = null;

eventButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    eventButtons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedEvent = btn.dataset.event;
    confirmBtn2.disabled = false;
  });
});

confirmBtn2.addEventListener('click', () => {
  card3.style.display = 'none';
  card4.style.display = 'block';
});

/* ---------------------------------------
   Card 4: message + accept -> summary reveal
--------------------------------------- */

const result4 = document.getElementById('result4');
const summaryText = document.getElementById('summaryText');

acceptBtn.addEventListener('click', () => {
  const formattedDate = new Date(dateInput.value).toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  summaryText.textContent =
    `${selectedEvent}, ${formattedDate}, ${selectedTime.toLowerCase()}. 🌹`;

  result4.classList.add('show');
  acceptBtn.style.display = 'none';
});

const chosenTimeEl = document.getElementById('chosenTime');

confirmBtn2.addEventListener('click', () => {
  chosenTimeEl.textContent = selectedTime;
  card3.style.display = 'none';
  card4.style.display = 'block';
});