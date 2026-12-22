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
let onMessageClose = null;

const closeMessage = () => {
  if (!activeMessage) {
    return;
  }

  activeMessage.remove();
  activeMessage = null;
  document.removeEventListener('keydown', onEscKeydown);

  if (onMessageClose) {
    const callback = onMessageClose;
    onMessageClose = null;
    callback();
  }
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

const showMessage = (type, callback = null) => {
  closeMessage();

  const { templateSelector, buttonSelector } = MESSAGES[type];
  const template = document.querySelector(templateSelector);
  const message = template.content.firstElementChild.cloneNode(true);

  message.querySelector(buttonSelector).addEventListener('click', onMessageButtonClick);
  message.addEventListener('click', onMessageClick);

  document.body.append(message);
  activeMessage = message;
  onMessageClose = callback;
  document.addEventListener('keydown', onEscKeydown);
};

const isMessageOpen = () => activeMessage !== null;

export { showMessage, isMessageOpen };
