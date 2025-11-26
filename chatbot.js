document.addEventListener("DOMContentLoaded", () => {
  const chatButton = document.getElementById("chat-button");
  const chatContainer = document.getElementById("chat-container");
  const closeChat = document.getElementById("close-chat");
  const sendBtn = document.getElementById("send-btn");
  const userInput = document.getElementById("user-input");
  const chatMessages = document.getElementById("chat-messages");

  const respuestas = {
    "hola": "¡Hola! 👋 Bienvenido a FrioLoko Helados 🍦 ¿Querés saber nuestros sabores, precios o promociones?",
    "sabores": "Tenemos Frutilla, Chocolate, Menta Granizada, Dulce de Leche y Cookies & Cream.",
    "precio": "El kilo cuesta $4500, 1/4 kilo $1500 y cucurucho $1200.",
    "promocion": "🎉 Hoy tenemos 2x1 en cucuruchos de 15 a 17 hs.",
    "direccion": "Estamos en calle San Belgrano 2604, Rosario.",
    "gracias": "¡Gracias a vos por escribirnos! 😊",
  };

  function agregarMensaje(texto, clase) {
    const msg = document.createElement("div");
    msg.classList.add("message", clase);
    msg.textContent = texto;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function enviarMensaje() {
    const mensaje = userInput.value.trim();
    if (!mensaje) return;
    agregarMensaje(mensaje, "user");
    userInput.value = "";

    const clave = Object.keys(respuestas).find(k =>
      mensaje.toLowerCase().includes(k)
    );

    setTimeout(() => {
      if (clave) {
        agregarMensaje(respuestas[clave], "bot");
      } else {
        agregarMensaje("No entendí 🤔. Probá con: sabores, precio o promoción.", "bot");
      }
    }, 400);
  }

  chatButton.addEventListener("click", () => chatContainer.classList.toggle("hidden"));
  closeChat.addEventListener("click", () => chatContainer.classList.add("hidden"));
  sendBtn.addEventListener("click", enviarMensaje);
  userInput.addEventListener("keypress", e => {
    if (e.key === "Enter") enviarMensaje();
  });
});
