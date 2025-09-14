// Fungsi untuk menambah mesej ke dalam chat box
function addMessage(message, isUser) {
    const chatBox = document.getElementById('chat-box');
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    
    if (isUser) {
        messageDiv.classList.add('user-message');
    } else {
        messageDiv.classList.add('bot-message');
    }
    
    const messageText = document.createElement('p');
    messageText.textContent = message;
    messageDiv.appendChild(messageText);
    
    chatBox.appendChild(messageDiv);
    
    // Scroll ke bahagian bawah chat box
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Fungsi untuk mendapatkan balasan automatik
function getAutoReply() {
    return "Ini hanya simulasi, AI sebenar belum dihidupkan. Terima kasih untuk mesej anda!";
}

// Fungsi untuk menghantar mesej
function sendMessage() {
    const userInput = document.getElementById('user-input');
    const message = userInput.value.trim();
    
    if (message !== '') {
        // Tambah mesej pengguna
        addMessage(message, true);
        
        // Kosongkan input
        userInput.value = '';
        
        // Simulasi kelewatan sebelum bot membalas
        setTimeout(() => {
            // Dapatkan dan tambah balasan bot
            const reply = getAutoReply();
            addMessage(reply, false);
        }, 1000);
    }
}

// Event listeners apabila DOM sudah dimuat sepenuhnya
document.addEventListener('DOMContentLoaded', function() {
    // Event listener untuk butang hantar
    const sendButton = document.getElementById('send-btn');
    sendButton.addEventListener('click', sendMessage);
    
    // Event listener untuk tekan Enter dalam input
    const userInput = document.getElementById('user-input');
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Fokuskan input apabila laman dimuat
    userInput.focus();
});