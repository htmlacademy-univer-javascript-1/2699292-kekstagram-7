import { isEscapeKey } from './util.js';

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesElement = bigPicture.querySelector('.likes-count');
const commentsElement = bigPicture.querySelector('.comments-count');
const commentsList = bigPicture.querySelector('.social__comments');
const captionElement = bigPicture.querySelector('.social__caption');
const commentCountElement = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const COMMENTS_PORTION = 5;
let currentComments = [];
let shownCommentsCount = 0;

const onEscKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    onCloseBigPictureClick();
  }
};

const createCommentElement = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = comment.avatar;
  avatarElement.alt = comment.name;
  avatarElement.width = 35;
  avatarElement.height = 35;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = comment.message;

  commentElement.appendChild(avatarElement);
  commentElement.appendChild(textElement);

  return commentElement;
};

const updateCommentCounter = () => {
  commentCountElement.firstChild.textContent = `${shownCommentsCount} из `;
  commentsElement.textContent = currentComments.length;
};

const updateCommentsLoader = () => {
  commentsLoader.classList.toggle('hidden', shownCommentsCount >= currentComments.length);
};

const onCommentsLoaderClick  = () => {
  const commentsPortion = currentComments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PORTION);
  const fragment = document.createDocumentFragment();

  commentsPortion.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });

  commentsList.appendChild(fragment);
  shownCommentsCount += commentsPortion.length;

  updateCommentCounter();
  updateCommentsLoader();
};

const openBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesElement.textContent = photo.likes;
  captionElement.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;
  commentsList.replaceChildren();

  onCommentsLoaderClick ();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeydown);
};

function onCloseBigPictureClick() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEscKeydown);
}

commentsLoader.addEventListener('click', onCommentsLoaderClick);
closeButton.addEventListener('click', onCloseBigPictureClick);

export { openBigPicture };
