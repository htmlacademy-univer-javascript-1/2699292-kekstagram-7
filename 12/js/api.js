const DATA_URL = 'https://29.javascript.htmlacademy.pro/kekstagram/data';
const SEND_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

function checkResponse(response) {
  if (!response.ok) {
    throw new Error('Не удалось загрузить фотографии');
  }

  return response.json();
}

const getData = async () => {
  const response = await fetch(DATA_URL);

  return checkResponse(response);
};

const sendData = async (formData) => {
  const response = await fetch(SEND_URL, {
    method: 'POST',
    body: formData,
  });

  return checkResponse(response);
};

export { getData, sendData };
