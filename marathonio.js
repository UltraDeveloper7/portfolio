const times = ['09:00', '09:30', '10:00', '10:30', '11:00'];
const schedule = {
  a: [[0, 0, 'Ρ-101', 'Επανέλεγχος'], [0, 1, 'Ρ-102', 'Πρώτη επίσκεψη'], [1, 0, 'Ρ-103', 'Εξέταση'], [2, 1, 'Ρ-104', 'Επανέλεγχος'], [4, 0, 'Ρ-105', 'Εξέταση']],
  b: [[0, 1, 'Ρ-201', 'Εξέταση'], [1, 1, 'Ρ-202', 'Επανέλεγχος'], [2, 0, 'Ρ-203', 'Πρώτη επίσκεψη'], [3, 1, 'Ρ-204', 'Εξέταση']]
};
const slots = document.querySelector('#slots');
const unit = document.querySelector('#unit');
const dialog = document.querySelector('#move');
const newTime = document.querySelector('#new-time');
const changes = document.querySelector('#changes');
let activeRecord = null;

function draw() {
  slots.replaceChildren();
  const records = schedule[unit.value];
  times.forEach((time, row) => {
    const line = slots.insertRow();
    const label = document.createElement('th');
    label.scope = 'row';
    label.textContent = time;
    line.append(label);
    [0, 1].forEach(column => {
      const match = records.find(record => record[0] === row && record[1] === column);
      const cell = line.insertCell();
      if (!match) {
        const free = document.createElement('div');
        free.className = 'slot free';
        free.textContent = 'Διαθέσιμο';
        cell.append(free);
        return;
      }
      const details = document.createElement('button');
      details.className = 'slot';
      details.textContent = match[2];
      details.type = 'button';
      details.dataset.record = match[2];
      const service = document.createElement('small');
      service.textContent = match[3];
      details.append(service);
      details.addEventListener('click', () => {
        activeRecord = match;
        const available = times.map((value, index) => ({ value, index })).filter(time => !records.some(item => item[0] === time.index && item[1] === column));
        newTime.replaceChildren(...available.map(time => new Option(time.value, time.index)));
        document.querySelector('#confirm').disabled = available.length === 0;
        document.querySelector('#move-info').textContent = match[2] + ' · Ιατρείο ' + (column + 1) + ' · ' + times[row];
        dialog.returnValue = 'cancel';
        dialog.showModal();
      });
      cell.append(details);
    });
  });
}
unit.addEventListener('change', draw);
dialog.addEventListener('close', () => {
  if (dialog.returnValue !== 'confirm' || !activeRecord) return;
  const previous = times[activeRecord[0]];
  activeRecord[0] = Number(newTime.value);
  const target = activeRecord[2];
  changes.textContent = target + ' · ' + previous + ' → ' + times[activeRecord[0]] + ' στο δείγμα.';
  draw();
  slots.querySelector('[data-record="' + target + '"]')?.focus();
});
draw();
