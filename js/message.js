import { isEscapeKey } from './util.js';

const MESSAGES = {
  success: {
    templateSelector: '#success',
    buttonSelector: '.success__button',
  },
  error: {
    templateSelector: '#error',
    buttonSelector: '.error__button',
  },
};

let activeMessage = null;

const closeMessage = () => {
  if (!activeMessage) {
    return;
  }

  activeMessage.remove();
  activeMessage = null;
  document.removeEventListener('keydown', onEscKeydown);
};

function onEscKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeMessage();
  }
}

const onMessageButtonClick = () => closeMessage();

const onMessageClick = (evt) => {
  if (evt.target === evt.currentTarget) {
    closeMessage();
  }
};

const showMessage = (type) => {
  closeMessage();

  const { templateSelector, buttonSelector } = MESSAGES[type];
  const template = document.querySelector(templateSelector);
  const message = template.content.firstElementChild.cloneNode(true);

  message.querySelector(buttonSelector).addEventListener('click', onMessageButtonClick);
  message.addEventListener('click', onMessageClick);

  document.body.append(message);
  activeMessage = message;
  document.addEventListener('keydown', onEscKeydown);
};

const isMessageOpen = () => activeMessage !== null;

export { showMessage, isMessageOpen };
