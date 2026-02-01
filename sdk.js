window.Chat = (function () {
    let messageCallback = null;
    let typingCallback = null;

    const botResponses = {
        "hello": "Hi there! How can I help you today?",
        "hi": "Hey! What's up?",
        "time": `The current time is ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
        "weather": "I'm not sure about the weather, but it's always sunny in the chat room! ☀️",
        "help": "I can tell you the time, say hello, or just chat. Try typing 'time'!",
        "bye": "Goodbye! Have a great day!",
        "default": "That's interesting! Tell me more about it."
    };

    const createMessage = (content, user) => ({
        content: content,
        user: user,
        timestamp: new Date(),
        id: Math.random().toString(36).substr(2, 9)
    });

    return {
        sendMessage: function (content) {
            const myMsg = createMessage(content, "Me");
            if (messageCallback) messageCallback(myMsg);

            const lowerContent = content.toLowerCase();

            setTimeout(() => {
                if (typingCallback) typingCallback("Assistant Bot");

                setTimeout(() => {
                    let replyText = botResponses["default"];

                    for (let key in botResponses) {
                        if (lowerContent.includes(key)) {
                            replyText = botResponses[key];
                            break;
                        }
                    }

                    const botMsg = createMessage(replyText, "Assistant Bot");
                    if (messageCallback) messageCallback(botMsg);
                }, 2000);
            }, 500);
        },

        onMessage: function (callback) {
            messageCallback = callback;
        },

        onTyping: function (callback) {
            typingCallback = callback;
            const input = document.getElementById('message-input');
            if (input) {
                input.addEventListener('input', () => {
                    if (typingCallback) typingCallback("Me");
                });
            }
        }
    };
})();