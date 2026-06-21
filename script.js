const sendBtn = document.getElementById("sendBtn");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");

function sendMessage(){

let text = input.value.trim();

if(text === ""){
return;
}

let userDiv = document.createElement("div");
userDiv.className = "user-message";
userDiv.innerText = text;

messages.appendChild(userDiv);

messages.scrollTop = messages.scrollHeight;

input.value = "";

setTimeout(function(){

let botReply;

if(text.toLowerCase() === "hi"){
botReply = "Hello 👋😊";
}
else if(text.toLowerCase() === "hello"){
botReply = "Hi there 😄💜";
}
else if(text.toLowerCase() === "how are you"){
botReply = "I'm fine 😍✨";
}
else if(text.toLowerCase() === "thank you"){
botReply = "You're welcome 🤗💖";
}
else if(text.toLowerCase() === "bye"){
botReply = "Goodbye 👋💜";
}
else{
botReply = "Message Received Successfully 💜";
}

let botDiv = document.createElement("div");
botDiv.className = "bot-message";
botDiv.innerText = "🤖 " + botReply;

messages.appendChild(botDiv);

messages.scrollTop = messages.scrollHeight;

},1000);

}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event){

if(event.key === "Enter"){
sendMessage();
}

});