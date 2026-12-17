import { debounce, shuffleArray } from './util.js';
import { renderPictures, removePictures } from './render.js';

const COUNT_OF_FILTER = 10;
const ACTIVE_CLASS = 'img-filters__button--active';
const FILTER_UPDATE_DELAY = 500;

const imgFilters = document.querySelector('.img-filters');
const imgFiltersForm = imgFilters.querySelector('.img-filters__form');

const availableFilters = {
  'filter-default': (photos) => photos.slice(),
  'filter-random': (photos) => shuffleArray(photos).slice(0, COUNT_OF_FILTER),
  'filter-discussed': (photos) => photos.slice().sort(
    (firstElement, secondElement) => secondElement.comments.length - firstElement.comments.length
  ),
};

const getFilterButton = (target) => target.closest('.img-filters__button');

const initFilters = (photos) => {
  const updateFilteredPictures = debounce((filterId) => {
    removePictures();
    renderPictures(availableFilters[filterId](photos));
  }, FILTER_UPDATE_DELAY);

  const onImgFiltersFormClick = (evt) => {
    const button = getFilterButton(evt.target);

    if (!button || !availableFilters[button.id]) {
      return;
    }

    const selectedButton = imgFiltersForm.querySelector(`.${ACTIVE_CLASS}`);

    if (selectedButton) {
      selectedButton.classList.remove(ACTIVE_CLASS);
    }

    button.classList.add(ACTIVE_CLASS);
    updateFilteredPictures(button.id);
  };

  imgFiltersForm.addEventListener('click', onImgFiltersFormClick);
  imgFilters.classList.remove('img-filters--inactive');
};

export { initFilters };
