import {openBigPicture} from './big-picture.js';

const pictureContainer = document.querySelector('.pictures');

const renderPictures = (photos) => {
  const pictureTemplate = document.querySelector('#picture').content;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < photos.length; i++) {
    const photo = photos[i];
    const photoElement = pictureTemplate.querySelector('.picture').cloneNode(true);

    const img = photoElement.querySelector('img');
    img.src = photo.url;
    img.alt = photo.description;

    const likes = photoElement.querySelector('.picture__likes');
    likes.textContent = photo.likes;

    const comments = photoElement.querySelector('.picture__comments');
    comments.textContent = photo.comments.length;

    photoElement.addEventListener('click', (evt) => {
      evt.preventDefault();
      openBigPicture(photo);
    });

    fragment.appendChild(photoElement);
  }
  pictureContainer.appendChild(fragment);
};

const photosContainer = pictureContainer.getElementsByClassName('picture');
const removePictures = () => {
  if (photosContainer) {
    [...photosContainer].forEach((photo) => photo.remove());
  }
};

export {renderPictures, removePictures};
