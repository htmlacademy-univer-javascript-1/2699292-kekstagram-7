import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { isMessageOpen, showMessage } from './message.js';
import { isEscapeKey } from './util.js';

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');
const hashtagField = uploadForm.querySelector('.text__hashtags');
const commentField = uploadForm.querySelector('.text__description');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');
const defaultPreviewSrc = previewImage.getAttribute('src');

let isSubmitting = false;
let previewUrl = null;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__item--invalid',
  successClass: 'img-upload__item--valid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__error',
});

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtagsCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS;

const validateHashtagsFormat = (value) =>
  getHashtags(value).every((hashtag) =>
    new RegExp(`^#[a-zа-яё0-9]{1,${MAX_HASHTAG_LENGTH - 1}}$`, 'i').test(hashtag)
  );

const validateHashtagsUnique = (value) => {
  const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());

  return hashtags.length === new Set(hashtags).size;
};

pristine.addValidator(
  hashtagField,
  validateHashtagsCount,
  'Нельзя указать больше пяти хэштегов'
);

pristine.addValidator(
  hashtagField,
  validateHashtagsFormat,
  'Хэштег должен начинаться с # и содержать только буквы и цифры. Максимум 20 символов'
);

pristine.addValidator(
  hashtagField,
  validateHashtagsUnique,
  'Хэштеги не должны повторяться'
);

pristine.addValidator(
  commentField,
  (value) => value.length <= MAX_COMMENT_LENGTH,
  'Комментарий не должен превышать 140 символов'
);

const resetPreview = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  previewImage.src = defaultPreviewSrc;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = '';
  });
};

const updatePreview = () => {
  const [file] = uploadInput.files;

  if (!file) {
    return;
  }

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;

  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  uploadForm.reset();
  uploadInput.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
  resetPreview();
};

const onUploadInputChange = () => {
  updatePreview();
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  resetScale();
  resetEffects();
};

const onUploadCancelClick = (evt) => {
  evt.preventDefault();
  closeUploadForm();
};

const onDocumentKeydown = (evt) => {
  if (!isEscapeKey(evt) || isMessageOpen()) {
    return;
  }

  if (
    !uploadOverlay.classList.contains('hidden') &&
    document.activeElement !== hashtagField &&
    document.activeElement !== commentField
  ) {
    closeUploadForm();
  }
};

const onUploadFormSubmit = async (evt) => {
  evt.preventDefault();

  if (isSubmitting || !pristine.validate()) {
    return;
  }

  isSubmitting = true;
  submitButton.disabled = true;

  try {
    await sendData(new FormData(uploadForm));
    closeUploadForm();
    showMessage('success');
  } catch (error) {
    uploadOverlay.classList.add('hidden');
    showMessage('error', () => {
      uploadOverlay.classList.remove('hidden');
    });
  } finally {
    isSubmitting = false;
    submitButton.disabled = false;
  }
};

uploadInput.addEventListener('change', onUploadInputChange);
uploadCancel.addEventListener('click', onUploadCancelClick);
document.addEventListener('keydown', onDocumentKeydown);
uploadForm.addEventListener('submit', onUploadFormSubmit);
