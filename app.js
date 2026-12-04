const LS_KEY = "kaleraChatData";
const DARK_KEY = "kaleraChatDark";
const EMOJIS = ["😀", "😂", "❤️", "👍", "😊", "🙏", "🎉", "😢", "🔥", "👏", "😍", "🤔"];
const COLORS = ["linear-gradient(135deg,#00a884,#008069)", "linear-gradient(135deg,#a55eea,#8854d0)", "linear-gradient(135deg,#ff6b6b,#ee5253)", "linear-gradient(135deg,#45aaf2,#2d98da)", "linear-gradient(135deg,#fd9644,#fa8231)", "linear-gradient(135deg,#26de81,#20bf6b)", "linear-gradient(135deg,#f368e0,#e84393)", "linear-gradient(135deg,#4b7bec,#3867d6)"];
const ONLINE = [1, 2, 3, 7];

function minsAgo(m) { return Date.now() - m * 60000; }

function seed() {
  return [
    { id: 1, name: "Hamza Nazeer", unread: 2, ri: 0, replies: ["Bilkul theek hai bhai", "Haan, kal milte hain", "Maine bhej di hai file, check karo"],
      messages: [
        { from: "them", text: "Bhai Lab 9 ho gaya?", t: minsAgo(180) },
        { from: "me", text: "Haan, kal raat complete kar liya tha", t: minsAgo(175), status: "read" },
        { from: "them", text: "Mujhe bhi samjha do thora sa", t: minsAgo(170) },
        { from: "them", text: "Wine wala dataset use karna hai na?", t: minsAgo(168) }
      ] },
    { id: 2, name: "Ayesha Khan", unread: 0, ri: 0, replies: ["Theek hai, kal baat karte hain", "Assignment kal submit karni hai", "Haan, mujhe bhi yehi lagta hai"],
      messages: [
        { from: "me", text: "Assignment kab submit karni hai?", t: minsAgo(300), status: "read" },
        { from: "them", text: "Kal subah 9 baje tak", t: minsAgo(295) },
        { from: "me", text: "Shukriya, main aaj raat kar loon ga", t: minsAgo(290), status: "read" }
      ] },
    { id: 3, name: "Bilal Ahmed", unread: 1, ri: 0, replies: ["Pakistan jeet jaye ga inshaAllah", "Kal match 7 baje hai", "Babar ne phir century mari!"],
      messages: [
        { from: "them", text: "Kal match dekh rahe ho?", t: minsAgo(60) },
        { from: "me", text: "Haan bilkul, 7 baje shuru hoga", t: minsAgo(55), status: "read" },
        { from: "them", text: "Chai ka intezam main kar loon ga", t: minsAgo(50) }
      ] },
    { id: 4, name: "Fatima Zahra", unread: 0, ri: 0, replies: ["Kal 10 baje class hai", "Notes main bhej deti hoon", "Sir ne kal quiz ka kaha hai"],
      messages: [
        { from: "them", text: "Kal class hai?", t: minsAgo(400) },
        { from: "me", text: "Haan, 10 baje AI Lab hai", t: minsAgo(395), status: "read" },
        { from: "them", text: "Theek hai, main notes le kar aati hoon", t: minsAgo(390) }
      ] },
    { id: 5, name: "Mahnoor", unread: 0, ri: 0, replies: ["Notes mil gaye, shukriya", "Kal library mein milte hain", "Ye wala topic mushkil hai"],
      messages: [
        { from: "me", text: "Notes bhej do please", t: minsAgo(500), status: "read" },
        { from: "them", text: "Abhi bhejti hoon, 2 minute", t: minsAgo(495) },
        { from: "them", text: "PDF bhej di hai, check karo", t: minsAgo(490) }
      ] },
    { id: 6, name: "Hassan Ali", unread: 0, ri: 0, replies: ["Project almost complete hai", "Kal demo dikhata hoon", "Backend ka kaam reh gaya hai"],
      messages: [
        { from: "them", text: "Project ka kya bana?", t: minsAgo(700) },
        { from: "me", text: "Frontend ho gaya hai, backend reh gaya hai", t: minsAgo(690), status: "read" },
        { from: "them", text: "Kal mil kar complete karte hain", t: minsAgo(685) }
      ] },
    { id: 7, name: "Zainab", unread: 3, ri: 0, replies: ["Concert 7 baje shuru hoga", "Ticket main ne le liya hai", "Bohot maza aaye ga!"],
      messages: [
        { from: "them", text: "Kal concert hai uni mein!", t: minsAgo(30) },
        { from: "them", text: "Tum aa rahe ho na?", t: minsAgo(28) },
        { from: "them", text: "Ticket sirf 500 ka hai", t: minsAgo(25) }
      ] },
    { id: 8, name: "Ali Raza", unread: 0, ri: 0, replies: ["Chalo, 9 baje online aana", "Kal rematch karte hain", "Tumhari team bohot strong hai"],
      messages: [
        { from: "me", text: "FIFA khelte hain?", t: minsAgo(900), status: "read" },
        { from: "them", text: "Haan, 9 baje online aana", t: minsAgo(895) },
        { from: "me", text: "Done, main ready hoon", t: minsAgo(890), status: "read" }
      ] }
  ];
}

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  return seed();
}

let contacts = load();
let activeId = null;

const contactsEl = document.getElementById("contacts");
const searchEl = document.getElementById("search");
const appEl = document.getElementById("app");
const chatEmpty = document.getElementById("chatEmpty");
const chatView = document.getElementById("chatView");
const chatAvatar = document.getElementById("chatAvatar");
const chatName = document.getElementById("chatName");
const chatStatus = document.getElementById("chatStatus");
const messagesEl = document.getElementById("messages");
const msgInput = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");
const emojiBtn = document.getElementById("emojiBtn");
const emojiPanel = document.getElementById("emojiPanel");
const darkBtn = document.getElementById("darkBtn");
const backBtn = document.getElementById("backBtn");

function save() { localStorage.setItem(LS_KEY, JSON.stringify(contacts)); }

function initials(name) {
  return name.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase();
}

function fmtTime(t) {
  const d = new Date(t);
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, "0");
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return h + ":" + m + " " + ap;
}

function lastMsg(c) { return c.messages[c.messages.length - 1]; }

function renderContacts() {
  const q = searchEl.value.trim().toLowerCase();
  contactsEl.innerHTML = "";
  contacts.forEach(function (c, i) {
    if (q && c.name.toLowerCase().indexOf(q) === -1) return;
    const last = lastMsg(c);
    const div = document.createElement("div");
    div.className = "contact" + (c.id === activeId ? " active" : "");
    div.innerHTML =
      '<div class="avatar-wrap"><div class="avatar" style="background:' + COLORS[i % COLORS.length] + '">' + initials(c.name) + '</div>' + (ONLINE.indexOf(c.id) !== -1 ? '<span class="online-dot"></span>' : "") + '</div>' +
      '<div class="contact-info">' +
        '<div class="contact-top"><span class="contact-name">' + c.name + '</span>' +
        '<span class="contact-time">' + (last ? fmtTime(last.t) : "") + '</span></div>' +
        '<div class="contact-preview">' + (last ? last.text : "") + '</div>' +
      '</div>' +
      (c.unread ? '<span class="badge">' + c.unread + '</span>' : "");
    div.onclick = function () { openChat(c.id); };
    contactsEl.appendChild(div);
  });
}

function ticksHtml(status) {
  if (status === "sent") return '<span class="ticks">✓</span>';
  if (status === "delivered") return '<span class="ticks">✓✓</span>';
  if (status === "read") return '<span class="ticks read">✓✓</span>';
  return "";
}

function renderMessages() {
  const c = contacts.find(function (x) { return x.id === activeId; });
  if (!c) return;
  messagesEl.innerHTML = '<div class="date-divider">Today</div>';
  c.messages.forEach(function (m) {
    const div = document.createElement("div");
    div.className = "msg " + (m.from === "me" ? "out" : "in");
    let meta = '<span class="msg-meta">' + fmtTime(m.t);
    if (m.from === "me") meta += " " + ticksHtml(m.status);
    meta += "</span>";
    div.innerHTML = m.text + meta;
    messagesEl.appendChild(div);
  });
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function openChat(id) {
  activeId = id;
  const c = contacts.find(function (x) { return x.id === id; });
  const i = contacts.indexOf(c);
  c.unread = 0;
  save();
  chatAvatar.textContent = initials(c.name);
  chatAvatar.style.background = COLORS[i % COLORS.length];
  chatName.textContent = c.name;
  chatStatus.textContent = "online";
  chatEmpty.hidden = true;
  chatView.hidden = false;
  appEl.classList.add("chat-open");
  renderContacts();
  renderMessages();
  msgInput.focus();
}

function sendMessage() {
  const text = msgInput.value.trim();
  if (!text || !activeId) return;
  const c = contacts.find(function (x) { return x.id === activeId; });
  const msg = { from: "me", text: text, t: Date.now(), status: "sent" };
  c.messages.push(msg);
  msgInput.value = "";
  emojiPanel.hidden = true;
  save();
  renderContacts();
  renderMessages();
  setTimeout(function () {
    msg.status = "delivered";
    save();
    if (activeId === c.id) renderMessages();
  }, 1000);
  setTimeout(function () {
    msg.status = "read";
    save();
    if (activeId === c.id) renderMessages();
  }, 2000);
  const delay = 1200 + Math.random() * 800;
  setTimeout(function () {
    if (activeId === c.id) {
      chatStatus.textContent = "typing...";
      const tip = document.createElement("div");
      tip.className = "typing";
      tip.id = "typingBubble";
      tip.textContent = c.name.split(" ")[0] + " is typing...";
      messagesEl.appendChild(tip);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
    setTimeout(function () { reply(c); }, 900 + Math.random() * 900);
  }, delay);
}

function reply(c) {
  const tip = document.getElementById("typingBubble");
  if (tip) tip.remove();
  const text = c.replies[c.ri % c.replies.length];
  c.ri = (c.ri + 1) % c.replies.length;
  c.messages.push({ from: "them", text: text, t: Date.now() });
  if (activeId !== c.id) c.unread = (c.unread || 0) + 1;
  save();
  renderContacts();
  if (activeId === c.id) {
    chatStatus.textContent = "online";
    renderMessages();
  }
}

function buildEmojiPanel() {
  EMOJIS.forEach(function (e) {
    const b = document.createElement("button");
    b.textContent = e;
    b.onclick = function () {
      msgInput.value += e;
      msgInput.focus();
    };
    emojiPanel.appendChild(b);
  });
}

sendBtn.onclick = sendMessage;
msgInput.addEventListener("keydown", function (e) { if (e.key === "Enter") sendMessage(); });
emojiBtn.onclick = function () { emojiPanel.hidden = !emojiPanel.hidden; };
searchEl.addEventListener("input", renderContacts);
backBtn.onclick = function () {
  activeId = null;
  appEl.classList.remove("chat-open");
  chatView.hidden = true;
  chatEmpty.hidden = false;
  renderContacts();
};
darkBtn.onclick = function () {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem(DARK_KEY, dark ? "1" : "0");
  darkBtn.textContent = dark ? "☀️" : "🌙";
};

if (localStorage.getItem(DARK_KEY) === "1") {
  document.body.classList.add("dark");
  darkBtn.textContent = "☀️";
}

buildEmojiPanel();
renderContacts();
