(() => {
  const meetings = [
    { id: '01', label: '1차 킥오프', path: 'index.html' },
    { id: '02', label: '2차 현장진단', path: 'meeting-02.html' },
  ];

  const picker = document.querySelector('.meeting-picker');
  if (!picker) return;

  const base = new URL('.', document.currentScript.src);
  const summary = picker.querySelector('summary');
  const current = meetings.find((meeting) => meeting.id === picker.dataset.meeting);
  if (current) picker.querySelector('[data-meeting-label]').textContent = current.label;

  const entries = meetings.map((meeting) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.textContent = meeting.label;
    link.href = new URL(meeting.path, base).href;
    if (meeting === current) link.setAttribute('aria-current', 'page');
    item.append(link);
    return item;
  });
  picker.querySelector('.meeting-options').replaceChildren(...entries);

  document.addEventListener('click', (event) => {
    if (picker.open && !picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !picker.open) return;
    picker.open = false;
    summary.focus();
  });
})();
