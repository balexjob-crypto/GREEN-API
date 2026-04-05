const API_URL = "https://1105.api.green-api.com";

const idInstanceInput = document.getElementById("idInstance");
const apiTokenInput = document.getElementById("apiTokenInstance");

const messageChatIdInput = document.getElementById("messageChatId");
const messageTextInput = document.getElementById("messageText");

const fileChatIdInput = document.getElementById("fileChatId");
const fileUrlInput = document.getElementById("fileUrl");
const fileNameInput = document.getElementById("fileName");
const fileCaptionInput = document.getElementById("fileCaption");

const responseField = document.getElementById("responseField");

const getSettingsBtn = document.getElementById("getSettingsBtn");
const getStateInstanceBtn = document.getElementById("getStateInstanceBtn");
const sendMessageBtn = document.getElementById("sendMessageBtn");
const sendFileByUrlBtn = document.getElementById("sendFileByUrlBtn");

function showResponse(data) {
  responseField.value =
    typeof data === "string" ? data : JSON.stringify(data, null, 2);
}

function getCredentials() {
  const idInstance = idInstanceInput.value.trim();
  const apiTokenInstance = apiTokenInput.value.trim();

  if (!idInstance || !apiTokenInstance) {
    throw new Error("Введите idInstance и ApiTokenInstance");
  }

  return { idInstance, apiTokenInstance };
}

function buildUrl(method, idInstance, apiTokenInstance) {
  return `${API_URL}/waInstance${idInstance}/${method}/${apiTokenInstance}`;
}

async function callApi(method, httpMethod = "GET", body = null) {
  const { idInstance, apiTokenInstance } = getCredentials();
  const url = buildUrl(method, idInstance, apiTokenInstance);

  const options = {
    method: httpMethod,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);
  const text = await response.text();

  try {
    const json = JSON.parse(text);
    showResponse(json);
  } catch {
    showResponse(text);
  }
}

getSettingsBtn.addEventListener("click", async () => {
  try {
    await callApi("getSettings", "GET");
  } catch (error) {
    showResponse({ error: error.message });
  }
});

getStateInstanceBtn.addEventListener("click", async () => {
  try {
    await callApi("getStateInstance", "GET");
  } catch (error) {
    showResponse({ error: error.message });
  }
});

sendMessageBtn.addEventListener("click", async () => {
  try {
    const chatId = messageChatIdInput.value.trim();
    const message = messageTextInput.value.trim();

    if (!chatId || !message) {
      throw new Error("Для sendMessage заполни chatId и текст сообщения");
    }

    await callApi("sendMessage", "POST", {
      chatId,
      message,
    });
  } catch (error) {
    showResponse({ error: error.message });
  }
});

sendFileByUrlBtn.addEventListener("click", async () => {
  try {
    const chatId = fileChatIdInput.value.trim();
    const urlFile = fileUrlInput.value.trim();
    const fileName = fileNameInput.value.trim();
    const caption = fileCaptionInput.value.trim();

    if (!chatId || !urlFile || !fileName) {
      throw new Error("Для sendFileByUrl заполни chatId, urlFile и fileName");
    }

    const payload = {
      chatId,
      urlFile,
      fileName,
    };

    if (caption) {
      payload.caption = caption;
    }

    await callApi("sendFileByUrl", "POST", payload);
  } catch (error) {
    showResponse({ error: error.message });
  }
});