'use strict';

document.querySelectorAll('[data-request]').forEach((row) => {
  const status = row.querySelector('.status');
  row.querySelector('.accept')?.addEventListener('click', () => {
    status.textContent = 'Accepted';
    status.className = 'status active';
    row.querySelector('.actions').remove();
    updatePendingCount();
  });

  row.querySelector('.decline')?.addEventListener('click', () => {
    status.textContent = 'Declined';
    status.className = 'status paused';
    row.querySelector('.actions').remove();
    updatePendingCount();
  });
});

function updatePendingCount() {
  const pending = document.querySelectorAll('.status.pending').length;
  document.querySelector('#pending-count').textContent = String(pending);
}
