const msgContainer = document.querySelector('#messages');
const messageInput = document.querySelector('#message-input');
const messageForm = document.querySelector('#message-form');
const typingIndicator = document.querySelector('#typing-indicator');

if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'login/login.html';
}

document.getElementById('username').textContent = localStorage.getItem('username');
const currentUsername = localStorage.getItem('username');

let lastSender = null;
let typingUsers = new Map();

messageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const content = messageInput.value.trim();
    if (content) {
        window.Chat.sendMessage(content);
        messageInput.value = '';
    }
});

window.Chat.onMessage((msg) => {
    renderMessage(msg);
});

function renderMessage(msg) {
    const isMe = msg.user === "Me";
    //  const displayName = isMe ? currentUsername : msg.user;

    const showHeader = msg.user !== lastSender;

    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isMe ? 'self' : ''} ${showHeader ? 'with-arrow' : ''}`;

    const time = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    msgDiv.innerHTML = `
        ${showHeader && !isMe ? `<div style="font-weight:bold; color: #4a90e2; font-size: 0.8em; margin-bottom: 4px;">${msg.user}</div>` : ''}
        <div class="content">${msg.content}</div>
        <div style="font-size: 0.7em; text-align: right; opacity: 0.6; margin-top: 4px;">${time}</div>
    `;

    msgContainer.appendChild(msgDiv);

    msgContainer.scrollTop = msgContainer.scrollHeight;
    lastSender = msg.user;
}

window.Chat.onTyping((username) => {
    if (username === "Me") return;

    typingUsers.set(username, Date.now());
    updateTypingUI();

    setTimeout(() => {
        if (Date.now() - typingUsers.get(username) >= 8000) {
            typingUsers.delete(username);
            updateTypingUI();
        }
    }, 8000);
});

function updateTypingUI() {
    const names = Array.from(typingUsers.keys());
    if (names.length === 0) {
        typingIndicator.textContent = '';
    } else {
        typingIndicator.textContent = `${names.join(', ')} ${names.length > 1 ? 'are' : 'is'} writing...`;
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    window.location.href = 'login/login.html';
}