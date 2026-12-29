
const input = document.getElementById("promptInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const historyBox = document.getElementById("history");

let activeChat = [];
let chats = JSON.parse(localStorage.getItem("cylo_chats") || "[]");
let busy = false;

// SAVE CHAT HISTORY

function saveHistory() {
  if (!activeChat.length) return;

  const id = activeChat.id || Date.now();
  activeChat.id = id;

  const title = activeChat.find(
    m => m.role === "user"
  )?.content || "New Chat";

  const chat = {
    id,
    title: title.slice(0, 40),
    messages: activeChat
  };

  const index = chats.findIndex(c => c.id === id);

  if (index >= 0) {
    chats[index] = chat;
  } else {
    chats.unshift(chat);
  }

  chats = chats.slice(0, 30);

  localStorage.setItem(
    "cylo_chats",
    JSON.stringify(chats)
  );

  renderHistory();
}

// DISPLAY HISTORY

function renderHistory() {
  historyBox.innerHTML = "";

  if (!chats.length) {
    historyBox.innerHTML =
      '<p class="empty-history">Your conversations will appear here.</p>';
    return;
  }

  chats.forEach(chat => {
    const item = document.createElement("div");

    item.className = "history-entry";
    item.textContent = chat.title;

    item.onclick = () => loadChat(chat.id);

    historyBox.appendChild(item);
  });
}

// DISPLAY MESSAGE

function addMessage(role, content) {
  const row = document.createElement("div");

  row.className = "message " + role;

  const avatar = document.createElement("div");
  avatar.className = "msg-avatar";
  avatar.textContent = role === "user" ? "Y" : "C";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = content;

  row.appendChild(avatar);
  row.appendChild(bubble);

  messages.appendChild(row);

  const area = document.getElementById("chatArea");
  area.scrollTop = area.scrollHeight;
}

// NEW CHAT

function newChat() {
  activeChat = [];
  messages.innerHTML = "";

  welcome.style.display = "block";

  input.value = "";
  input.focus();
}

// LOAD OLD CHAT

function loadChat(id) {
  const chat = chats.find(c => c.id === id);

  if (!chat) return;

  activeChat = chat.messages.slice();
  activeChat.id = id;

  messages.innerHTML = "";
  welcome.style.display = "none";

  activeChat.forEach(message => {
    addMessage(message.role, message.content);
  });

  document.getElementById("sidebar").classList.remove("open");
}

// SEND MESSAGE

async function sendMessage(text) {
  text = (text || input.value).trim();

  if (!text || busy) return;

  busy = true;
  sendBtn.disabled = true;

  input.value = "";
  input.style.height = "auto";

  welcome.style.display = "none";

  activeChat.push({
    role: "user",
    content: text
  });

  addMessage("user", text);

  const typing = document.createElement("div");

  typing.className = "typing";
  typing.textContent = "CYLO is thinking...";

  messages.appendChild(typing);

  try {

    const response = await fetch("/api/chat", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        messages: activeChat.map(m => ({
          role: m.role,
          content: m.content
        }))
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "AI service unavailable."
      );
    }

    const answer = data.reply || "No answer received.";

    activeChat.push({
      role: "assistant",
      content: answer
    });

    typing.remove();

    addMessage("assistant", answer);

    saveHistory();

  } catch (error) {

    typing.remove();

    addMessage(
      "assistant",
      "⚠️ CYLO AI connection is not ready. Please connect the secure AI backend."
    );

    console.error(error);

  } finally {

    busy = false;
    sendBtn.disabled = false;
    input.focus();

  }
}

// BUTTON EVENTS

sendBtn.addEventListener("click", () => {
  sendMessage();
});

document.getElementById("newChat")
  .addEventListener("click", newChat);

// ENTER TO SEND

input.addEventListener("keydown", event => {

  if (
    event.key === "Enter" &&
    !event.shiftKey
  ) {
    event.preventDefault();
    sendMessage();
  }

});

// AUTO RESIZE

input.addEventListener("input", () => {

  input.style.height = "auto";

  input.style.height =
    Math.min(input.scrollHeight, 140) + "px";

});

// MOBILE SIDEBAR

document.getElementById("menuBtn")
  .addEventListener("click", () => {

    document.getElementById("sidebar")
      .classList.toggle("open");

  });

// THEME BUTTON

document.getElementById("themeBtn")
  .addEventListener("click", () => {

    document.body.classList.toggle("light");

  });

// SUGGESTION BUTTONS

document.querySelectorAll(".suggestion")
  .forEach(button => {

    button.addEventListener("click", () => {

      sendMessage(button.dataset.prompt);

    });

  });

// EXPLORE

document.getElementById("exploreBtn")
  .addEventListener("click", () => {

    input.value = "Give me some amazing ideas to explore.";

    input.focus();

  });

// INITIALIZE

renderHistory();
