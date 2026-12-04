const LS_KEY = "kaleraChatData";
const DARK_KEY = "kaleraChatDark";
const WP_KEY = "kaleraChatWallpaper";
const VIEWED_KEY = "kaleraChatStatusViewed";
const EMOJIS = ["😀", "😂", "❤️", "👍", "😊", "🙏", "🎉", "😢", "🔥", "👏", "😍", "🤔"];
const REACTS = ["❤️", "👍", "😂", "😮", "😢", "🔥"];
const COLORS = ["linear-gradient(135deg,#00a884,#008069)", "linear-gradient(135deg,#a55eea,#8854d0)", "linear-gradient(135deg,#ff6b6b,#ee5253)", "linear-gradient(135deg,#45aaf2,#2d98da)", "linear-gradient(135deg,#fd9644,#fa8231)", "linear-gradient(135deg,#26de81,#20bf6b)", "linear-gradient(135deg,#f368e0,#e84393)", "linear-gradient(135deg,#4b7bec,#3867d6)"];
const ONLINE = [1, 2, 3, 7];
const WALLPAPERS = [
  { key: "doodle", label: "Default doodle", swatch: "#efeae2" },
  { key: "light", label: "Solid light", swatch: "#f0f2f5" },
  { key: "green", label: "Dark green", swatch: "#075e54" },
  { key: "navy", label: "Navy", swatch: "#1a2b4a" },
  { key: "warm", label: "Warm", swatch: "#f5e6d3" }
];
const WP_BG = { light: "#f0f2f5", green: "#075e54", navy: "#1a2b4a", warm: "#f5e6d3" };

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

const STATUSES = [
  { id: 1, text: "Lab 9 complete! 🎉", t: minsAgo(45) },
  { id: 2, text: "Assignment submit ho gayi ✅", t: minsAgo(120) },
  { id: 3, text: "Match night! 🏏", t: minsAgo(20) },
  { id: 5, text: "Library vibes 📚", t: minsAgo(200) },
  { id: 7, text: "Concert kal hai! 🎵", t: minsAgo(10) }
];

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  return seed();
}

function loadViewed() {
  try {
    const raw = localStorage.getItem(VIEWED_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  return [];
}

let contacts = load();
let viewedStatus = loadViewed();
let activeId = null;

const contactsEl = document.getElementById("contacts");
const statusListEl = document.getElementById("statusList");
const searchBox = document.getElementById("searchBox");
const searchEl = document.getElementById("search");
const tabChats = document.getElementById("tabChats");
const tabStatus = document.getElementById("tabStatus");
const appEl = document.getElementById("app");
const chatPane = document.getElementById("chatPane");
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
const menuBtn = document.getElementById("menuBtn");
const wpMenu = document.getElementById("wpMenu");
const attachBtn = document.getElementById("attachBtn");
const imgInput = document.getElementById("imgInput");
const micBtn = document.getElementById("micBtn");
const inputRow = document.getElementById("inputRow");
const recBar = document.getElementById("recBar");
const recTimerEl = document.getElementById("recTimer");
const recCancel = document.getElementById("recCancel");
const recSend = document.getElementById("recSend");
const micNote = document.getElementById("micNote");
const reactPicker = document.getElementById("reactPicker");
const statusViewer = document.getElementById("statusViewer");
const svBar = document.getElementById("svBar");
const svAvatar = document.getElementById("svAvatar");
const svName = document.getElementById("svName");
const svTime = document.getElementById("svTime");
const svContent = document.getElementById("svContent");
const svText = document.getElementById("svText");
const svClose = document.getElementById("svClose");
const svPrev = document.getElementById("svPrev");
const svNext = document.getElementById("svNext");

function save() { localStorage.setItem(LS_KEY, JSON.stringify(contacts)); }
function saveViewed() { localStorage.setItem(VIEWED_KEY, JSON.stringify(viewedStatus)); }

function initials(name) {
  return name.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase();
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function fmtTime(t) {
  const d = new Date(t);
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, "0");
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return h + ":" + m + " " + ap;
}

function fmtAgo(t) {
  const mins = Math.max(1, Math.round((Date.now() - t) / 60000));
  if (mins < 60) return mins + "m ago";
  const h = Math.round(mins / 60);
  return h + "h ago";
}

function fmtDur(s) {
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

function contactById(id) { return contacts.find(function (x) { return x.id === id; }); }
function lastMsg(c) { return c.messages[c.messages.length - 1]; }

function previewText(m) {
  if (!m) return "";
  if (m.type === "voice") return "🎤 Voice message";
  if (m.type === "image") return "📷 Photo";
  return m.text;
}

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
        '<div class="contact-preview">' + esc(previewText(last)) + '</div>' +
      '</div>' +
      (c.unread ? '<span class="badge">' + c.unread + '</span>' : "");
    div.onclick = function () { openChat(c.id); };
    contactsEl.appendChild(div);
  });
}

function renderStatus() {
  statusListEl.innerHTML = "";
  STATUSES.forEach(function (s, i) {
    const c = contactById(s.id);
    const ci = contacts.indexOf(c);
    const viewed = viewedStatus.indexOf(s.id) !== -1;
    const div = document.createElement("div");
    div.className = "status-row";
    div.innerHTML =
      '<div class="status-ring' + (viewed ? " viewed" : "") + '"><div class="avatar" style="background:' + COLORS[ci % COLORS.length] + '">' + initials(c.name) + '</div></div>' +
      '<div class="contact-info">' +
        '<div class="contact-name">' + c.name + '</div>' +
        '<div class="status-time">' + fmtAgo(s.t) + '</div>' +
      '</div>';
    div.onclick = function () { openStatus(i); };
    statusListEl.appendChild(div);
  });
}

function showTab(tab) {
  const isStatus = tab === "status";
  tabChats.classList.toggle("active", !isStatus);
  tabStatus.classList.toggle("active", isStatus);
  contactsEl.hidden = isStatus;
  searchBox.hidden = isStatus;
  statusListEl.hidden = !isStatus;
  if (isStatus) renderStatus();
}

function ticksHtml(status) {
  if (status === "sent") return '<span class="ticks">✓</span>';
  if (status === "delivered") return '<span class="ticks">✓✓</span>';
  if (status === "read") return '<span class="ticks read">✓✓</span>';
  return "";
}

function reactionPills(m) {
  if (!m.reactions) return "";
  return Object.keys(m.reactions).map(function (e) {
    return '<span class="react-pill">' + e + " " + m.reactions[e] + "</span>";
  }).join("");
}

let voiceAudio = null;
let voiceBtn = null;

function toggleVoice(data, btn) {
  if (voiceAudio && voiceBtn === btn && !voiceAudio.paused) {
    voiceAudio.pause();
    btn.textContent = "▶";
    return;
  }
  if (voiceAudio) {
    voiceAudio.pause();
    if (voiceBtn) voiceBtn.textContent = "▶";
  }
  voiceAudio = new Audio(data);
  voiceBtn = btn;
  btn.textContent = "⏸";
  voiceAudio.onended = function () { btn.textContent = "▶"; voiceAudio = null; voiceBtn = null; };
  voiceAudio.play().catch(function () { btn.textContent = "▶"; });
}

function renderMessages() {
  const c = contactById(activeId);
  if (!c) return;
  messagesEl.innerHTML = '<div class="date-divider">Today</div>';
  c.messages.forEach(function (m, idx) {
    const div = document.createElement("div");
    div.className = "msg " + (m.from === "me" ? "out" : "in");
    let body = "";
    if (m.type === "image") {
      div.classList.add("img-msg");
      body = '<img class="msg-img" src="' + m.data + '" alt="Photo">';
    } else if (m.type === "voice") {
      div.classList.add("voice-msg");
      body = '<button class="voice-play" type="button">▶</button><span class="voice-dur">' + fmtDur(m.dur || 0) + "</span>";
    } else {
      body = esc(m.text);
    }
    let meta = '<span class="msg-meta">' + fmtTime(m.t);
    if (m.from === "me") meta += " " + ticksHtml(m.status);
    meta += "</span>";
    div.innerHTML = body + meta + reactionPills(m);
    const trig = document.createElement("button");
    trig.className = "react-trigger";
    trig.type = "button";
    trig.textContent = "😊";
    trig.onclick = function (ev) {
      ev.stopPropagation();
      openReactPicker(div, c.id, idx);
    };
    div.appendChild(trig);
    let pressTimer = null;
    div.addEventListener("touchstart", function () {
      pressTimer = setTimeout(function () { openReactPicker(div, c.id, idx); }, 600);
    }, { passive: true });
    div.addEventListener("touchend", function () { if (pressTimer) clearTimeout(pressTimer); });
    div.addEventListener("touchmove", function () { if (pressTimer) clearTimeout(pressTimer); });
    const playBtn = div.querySelector(".voice-play");
    if (playBtn) {
      playBtn.onclick = function (ev) {
        ev.stopPropagation();
        toggleVoice(m.data, playBtn);
      };
    }
    messagesEl.appendChild(div);
  });
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

let reactTarget = null;

function openReactPicker(anchor, cid, idx) {
  reactTarget = { cid: cid, idx: idx };
  reactPicker.innerHTML = "";
  REACTS.forEach(function (e) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = e;
    b.onclick = function () {
      const c = contactById(reactTarget.cid);
      const m = c.messages[reactTarget.idx];
      if (!m.reactions) m.reactions = {};
      m.reactions[e] = (m.reactions[e] || 0) + 1;
      save();
      reactPicker.hidden = true;
      renderMessages();
    };
    reactPicker.appendChild(b);
  });
  reactPicker.hidden = false;
  const r = anchor.getBoundingClientRect();
  const pw = reactPicker.offsetWidth || 240;
  let left = Math.max(8, Math.min(r.left, window.innerWidth - pw - 8));
  let top = r.top - 54;
  if (top < 8) top = r.bottom + 8;
  reactPicker.style.left = left + "px";
  reactPicker.style.top = top + "px";
}

function openChat(id) {
  activeId = id;
  const c = contactById(id);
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

function pushMyMessage(msg) {
  const c = contactById(activeId);
  if (!c) return;
  c.messages.push(msg);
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

function sendMessage() {
  const text = msgInput.value.trim();
  if (!text || !activeId) return;
  msgInput.value = "";
  emojiPanel.hidden = true;
  pushMyMessage({ from: "me", text: text, t: Date.now(), status: "sent" });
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

function buildWpMenu() {
  const current = localStorage.getItem(WP_KEY) || "doodle";
  WALLPAPERS.forEach(function (w) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "wp-opt" + (w.key === current ? " sel" : "");
    b.innerHTML = '<span class="wp-swatch" style="background:' + w.swatch + '"></span>' + w.label;
    b.onclick = function () {
      applyWallpaper(w.key);
      wpMenu.hidden = true;
      buildWpMenu();
    };
    wpMenu.appendChild(b);
  });
}

function applyWallpaper(key) {
  if (key === "doodle") {
    chatPane.style.backgroundColor = "";
    chatPane.style.backgroundImage = "";
  } else {
    chatPane.style.backgroundColor = WP_BG[key];
    chatPane.style.backgroundImage = "none";
  }
  localStorage.setItem(WP_KEY, key);
}

let rec = null;
let recChunks = [];
let recStream = null;
let recTimer = null;
let recSecs = 0;
let recSendFlag = false;

function showMicNote() {
  micNote.hidden = false;
  setTimeout(function () { micNote.hidden = true; }, 3000);
}

function stopRecTracks() {
  if (recStream) {
    recStream.getTracks().forEach(function (tr) { tr.stop(); });
    recStream = null;
  }
}

function finishRecording() {
  if (recTimer) { clearInterval(recTimer); recTimer = null; }
  inputRow.hidden = false;
  recBar.hidden = true;
  const send = recSendFlag;
  const secs = recSecs;
  const chunks = recChunks.slice();
  stopRecTracks();
  rec = null;
  if (!send || !chunks.length) return;
  const blob = new Blob(chunks, { type: recMime() });
  const reader = new FileReader();
  reader.onload = function (e) {
    pushMyMessage({ from: "me", type: "voice", data: e.target.result, dur: secs, t: Date.now(), status: "sent" });
  };
  reader.readAsDataURL(blob);
}

function recMime() {
  if (window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported("audio/webm")) return "audio/webm";
  return "";
}

async function startRecording() {
  if (!navigator.mediaDevices || !window.MediaRecorder) { showMicNote(); return; }
  try {
    recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (e) {
    showMicNote();
    return;
  }
  recChunks = [];
  recSendFlag = false;
  rec = new MediaRecorder(recStream, recMime() ? { mimeType: recMime() } : undefined);
  rec.ondataavailable = function (e) { if (e.data && e.data.size) recChunks.push(e.data); };
  rec.onstop = finishRecording;
  rec.start();
  recSecs = 0;
  recTimerEl.textContent = "0:00";
  inputRow.hidden = true;
  recBar.hidden = false;
  recTimer = setInterval(function () {
    recSecs++;
    recTimerEl.textContent = fmtDur(recSecs);
    if (recSecs >= 60) {
      recSendFlag = true;
      if (rec) rec.stop();
    }
  }, 1000);
}

function stopRecording(send) {
  recSendFlag = send;
  if (recTimer) { clearInterval(recTimer); recTimer = null; }
  if (rec && rec.state !== "inactive") {
    rec.stop();
  } else {
    finishRecording();
  }
}

let viewerIdx = 0;
let viewerTimer = null;

function openStatus(i) {
  viewerIdx = i;
  const s = STATUSES[i];
  const c = contactById(s.id);
  const ci = contacts.indexOf(c);
  if (viewedStatus.indexOf(s.id) === -1) {
    viewedStatus.push(s.id);
    saveViewed();
    renderStatus();
  }
  svAvatar.textContent = initials(c.name);
  svAvatar.style.background = COLORS[ci % COLORS.length];
  svName.textContent = c.name;
  svTime.textContent = fmtAgo(s.t);
  svText.textContent = s.text;
  svContent.style.background = COLORS[ci % COLORS.length];
  const oldBar = document.getElementById("svBar");
  const newBar = oldBar.cloneNode(false);
  oldBar.parentNode.replaceChild(newBar, oldBar);
  newBar.style.animation = "svProg 4s linear forwards";
  statusViewer.hidden = false;
  if (viewerTimer) clearTimeout(viewerTimer);
  viewerTimer = setTimeout(function () {
    if (viewerIdx + 1 < STATUSES.length) openStatus(viewerIdx + 1);
    else closeStatus();
  }, 4000);
}

function closeStatus() {
  if (viewerTimer) { clearTimeout(viewerTimer); viewerTimer = null; }
  statusViewer.hidden = true;
}

sendBtn.onclick = sendMessage;
msgInput.addEventListener("keydown", function (e) { if (e.key === "Enter") sendMessage(); });
emojiBtn.onclick = function () { emojiPanel.hidden = !emojiPanel.hidden; };
searchEl.addEventListener("input", renderContacts);
tabChats.onclick = function () { showTab("chats"); };
tabStatus.onclick = function () { showTab("status"); };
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
menuBtn.onclick = function (e) {
  e.stopPropagation();
  wpMenu.hidden = !wpMenu.hidden;
};
document.addEventListener("click", function (e) {
  if (!wpMenu.hidden && !e.target.closest("#wpMenu") && !e.target.closest("#menuBtn")) wpMenu.hidden = true;
  if (!reactPicker.hidden && !e.target.closest("#reactPicker") && !e.target.closest(".react-trigger")) reactPicker.hidden = true;
});
attachBtn.onclick = function () { imgInput.click(); };
imgInput.addEventListener("change", function () {
  const file = imgInput.files && imgInput.files[0];
  imgInput.value = "";
  if (!file || !activeId) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const max = 800;
      let w = img.width, h = img.height;
      if (w > max || h > max) {
        const s = Math.min(max / w, max / h);
        w = Math.round(w * s);
        h = Math.round(h * s);
      }
      const cv = document.createElement("canvas");
      cv.width = w;
      cv.height = h;
      cv.getContext("2d").drawImage(img, 0, 0, w, h);
      pushMyMessage({ from: "me", type: "image", data: cv.toDataURL("image/jpeg", 0.85), t: Date.now(), status: "sent" });
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
});
micBtn.onclick = startRecording;
recCancel.onclick = function () { stopRecording(false); };
recSend.onclick = function () { stopRecording(true); };
svClose.onclick = closeStatus;
svPrev.onclick = function () { if (viewerIdx > 0) openStatus(viewerIdx - 1); };
svNext.onclick = function () {
  if (viewerIdx + 1 < STATUSES.length) openStatus(viewerIdx + 1);
  else closeStatus();
};

if (localStorage.getItem(DARK_KEY) === "1") {
  document.body.classList.add("dark");
  darkBtn.textContent = "☀️";
}

applyWallpaper(localStorage.getItem(WP_KEY) || "doodle");
buildEmojiPanel();
buildWpMenu();
renderContacts();
renderStatus();
