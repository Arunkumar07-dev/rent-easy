'use strict';

const cancelButton = document.querySelector('#cancel-request');
cancelButton?.addEventListener('click', () => {
  document.querySelector('#request-status').textContent = 'Cancelled';
  document.querySelector('#request-status').className = 'status';
  document.querySelector('#pending-count').textContent = '0';
  cancelButton.remove();
});
