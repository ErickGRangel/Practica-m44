const responses = {
    'hola': 'Hola! Como estas?',
    'adios': 'Adios! Que tengas un buen dia.',
    'como estas': 'Estoy bien, gracias por preguntar.',
    'que puedes hacer': 'Puedo responder a tus preguntas basicas.'
};

const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
const suggestionButtons = document.querySelectorAll('.suggestion');

function addMessage(text, isUser) {
    const messageDiv = document.createElement('div');
    
    if (isUser) {
        messageDiv.className = 'message user-message';
    } else {
        messageDiv.className = 'message bot-message';
    }

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


function getBotResponse(userMessage) {
    const cleanMessage = userMessage.toLowerCase().trim();
    
    if (responses[cleanMessage]) {
        return responses[cleanMessage];
    }
    
    if (cleanMessage.includes('hola')) {
        return responses['hola'];
    } else if (cleanMessage.includes('adios')) {
        return responses['adios'];
    } else if (cleanMessage.includes('como estas')) {
        return responses['como estas'];
    } else if (cleanMessage.includes('que puedes hacer')) {
        return responses['que puedes hacer'];
    }
    
    return 'Lo siento, no entiendo esa pregunta. Prueba con "hola", "como estas", "que puedes hacer" o "adios".';
}


function handleSendMessage() {
    const message = userInput.value;
    if (message.trim() === '') {
        return;
    }
    addMessage(message, true);
    userInput.value = '';
    

    setTimeout(function() {
        const botResponse = getBotResponse(message);
        addMessage(botResponse, false);
    }, 500);
}


function handleSuggestion(event) {
    const question = event.target.getAttribute('data-question');
    userInput.value = question;
    handleSendMessage();
}


sendButton.addEventListener('click', handleSendMessage);


userInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        handleSendMessage();
    }
});


suggestionButtons.forEach(function(button) {
    button.addEventListener('click', handleSuggestion);
});

window.addEventListener('load', function() {
});