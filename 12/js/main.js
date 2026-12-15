import { getData } from './api.js';
import { renderPictures } from './render.js';
import { initFilters } from './filters.js';
import './form.js';

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(() => {
    const errorMessage = document.createElement('p');
    errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
    errorMessage.classList.add('data-error');
    errorMessage.setAttribute('role', 'alert');

    document.querySelector('.pictures').before(errorMessage);
  });
