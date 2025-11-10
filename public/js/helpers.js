const chatBlob = []
let chat = document.querySelector("#chat")
const chatWrap = document.querySelector(".chatboxWrap");

// chat functions

chat.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    handleChat();
  }
})

document.querySelector(".send").addEventListener("click", (e) => {
handleChat();
    e.preventDefault();
});

const handleChat = () => {
    if (chat.value) {
        chatBlob.push(chat.value)
        pushMessage(chat.value)
// clear chat
        chat.value = "";
    }
}

function pushMessage (chatMessage) {

    const messageElement = document.createElement("div");
    messageElement.classList.add("message")
    messageElement.textContent = chatMessage
    chatWrap.appendChild(messageElement)
    console.log(chatBlob);
}

// file upload functions

const fileInput = document.getElementById('imgUp');

fileInput.addEventListener('change', function () {
  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.className = 'preview';
      chatWrap.appendChild(img);
    };
    reader.readAsDataURL(fileInput.files[0]);
  }
});
