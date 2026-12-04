const LS_KEY = "kaleraChatData";
const DARK_KEY = "kaleraChatDark";
const WP_KEY = "kaleraChatWallpaper";
const VIEWED_KEY = "kaleraChatStatusViewed";
const CALLS_KEY = "kaleraChatCalls";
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
const GROUP_MEMBERS = [
  { id: 1, name: "Hamza Nazeer", color: "#00a884" },
  { id: 2, name: "Ayesha Khan", color: "#a55eea" },
  { id: 3, name: "Bilal Ahmed", color: "#45aaf2" },
  { id: 5, name: "Mahnoor", color: "#fd9644" }
];
const GROUP_REPLIES = [
  { mid: 1, text: "Bilkul theek hai, kal class mein discuss karte hain" },
  { mid: 2, text: "Assignment ka deadline yaad hai na sab ko?" },
  { mid: 3, text: "Haan, ye wala topic mujhe bhi samajh nahi aaya" },
  { mid: 5, text: "Notes maine group mein bhej diye hain" },
  { mid: 1, text: "Sir ne kal quiz ka kaha hai, tayyari kar lo" },
  { mid: 2, text: "Lab 9 ka demo kal hai, sab ready rehna" }
];

function minsAgo(m) { return Date.now() - m * 60000; }

function seed() {
  return [
    { id: 0, name: "AI 3A Class", group: true, unread: 1, ri: 0, lastReplier: null, pinned: true, muted: false, archived: false, disappearing: false,
      messages: [
        { from: "them", sender: 1, text: "Kal AI Lab 9 ka demo hai, sab ready ho?", t: minsAgo(40) },
        { from: "them", sender: 2, text: "Assignment submit kar di hai maine", t: minsAgo(35) },
        { from: "me", text: "Mera demo ready hai, kal dikhata hoon", t: minsAgo(30), status: "read" },
        { from: "them", sender: 3, text: "Sir ne kaha hai viva bhi hoga", t: minsAgo(25) }
      ] },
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

function seedCalls() {
  return [
    { cid: 1, type: "voice", dir: "outgoing", dur: 134, t: minsAgo(90) },
    { cid: 2, type: "video", dir: "missed", dur: 0, t: minsAgo(200) },
    { cid: 3, type: "voice", dir: "incoming", dur: 332, t: minsAgo(400) },
    { cid: 7, type: "video", dir: "outgoing", dur: 65, t: minsAgo(700) },
    { cid: 5, type: "voice", dir: "missed", dur: 0, t: minsAgo(900) }
  ];
}

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      data.forEach(function (c) {
        if (c.pinned === undefined) c.pinned = false;
        if (c.muted === undefined) c.muted = false;
        if (c.archived === undefined) c.archived = false;
        if (c.disappearing === undefined) c.disappearing = false;
        if (c.ri === undefined) c.ri = 0;
        if (c.unread === undefined) c.unread = 0;
        c.messages = c.messages.filter(function (m) { return !m.expires || m.expires > Date.now(); });
      });
      seed().slice().reverse().forEach(function (c) {
        if (!data.some(function (d) { return d.id === c.id; })) data.unshift(c);
      });
      return data;
    }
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

function loadCalls() {
  try {
    const raw = localStorage.getItem(CALLS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  return seedCalls();
}

let contacts = load();
let viewedStatus = loadViewed();
let calls = loadCalls();
let activeId = null;
let currentTab = "chats";
let replyQuote = null;
let fwdTarget = null;
let ctxTarget = null;
let contactMenuTarget = null;
let chatSearchQ = "";
let searchHits = [];
let searchIdx = -1;
let callActive = null;
let callRingTimeout = null;
let callTickInterval = null;

const contactsEl = document.getElementById("contacts");
const statusListEl = document.getElementById("statusList");
const callsList = document.getElementById("callsList");
const starredLink = document.getElementById("starredLink");
const starredCount = document.getElementById("starredCount");
const starredView = document.getElementById("starredView");
const searchBox = document.getElementById("searchBox");
const searchEl = document.getElementById("search");
const tabChats = document.getElementById("tabChats");
const tabStatus = document.getElementById("tabStatus");
const tabCalls = document.getElementById("tabCalls");
const appEl = document.getElementById("app");
const chatPane = document.getElementById("chatPane");
const chatEmpty = document.getElementById("chatEmpty");
const chatView = document.getElementById("chatView");
const chatAvatar = document.getElementById("chatAvatar");
const chatName = document.getElementById("chatName");
const chatStatus = document.getElementById("chatStatus");
const chatInfoEl = document.querySelector(".chat-info");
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
const ctxMenu = document.getElementById("ctxMenu");
const contactMenu = document.getElementById("contactMenu");
const fwdModal = document.getElementById("fwdModal");
const fwdList = document.getElementById("fwdList");
const fwdClose = document.getElementById("fwdClose");
const replyStrip = document.getElementById("replyStrip");
const replyName = document.getElementById("replyName");
const replyText = document.getElementById("replyText");
const replyCancel = document.getElementById("replyCancel");
const voiceCallBtn = document.getElementById("voiceCallBtn");
const videoCallBtn = document.getElementById("videoCallBtn");
const chatSearchBtn = document.getElementById("chatSearchBtn");
const chatSearchBar = document.getElementById("chatSearchBar");
const chatSearchInput = document.getElementById("chatSearchInput");
const searchCount = document.getElementById("searchCount");
const searchUp = document.getElementById("searchUp");
const searchDown = document.getElementById("searchDown");
const searchClose = document.getElementById("searchClose");
const infoPanel = document.getElementById("infoPanel");
const infoClose = document.getElementById("infoClose");
const infoAvatar = document.getElementById("infoAvatar");
const infoName = document.getElementById("infoName");
const infoStatus = document.getElementById("infoStatus");
const infoMedia = document.getElementById("infoMedia");
const infoMute = document.getElementById("infoMute");
const infoDisappearing = document.getElementById("infoDisappearing");
const infoExport = document.getElementById("infoExport");
const callScreen = document.getElementById("callScreen");
const callVideoArea = document.getElementById("callVideoArea");
const callAvatar = document.getElementById("callAvatar");
const callName = document.getElementById("callName");
const callStatus = document.getElementById("callStatus");
const callTimerEl = document.getElementById("callTimer");
const callMuteBtn = document.getElementById("callMuteBtn");
const callSpeakerBtn = document.getElementById("callSpeakerBtn");
const callEndBtn = document.getElementById("callEndBtn");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

function save() { localStorage.setItem(LS_KEY, JSON.stringify(contacts)); }
function saveViewed() { localStorage.setItem(VIEWED_KEY, JSON.stringify(viewedStatus)); }
function saveCalls() { localStorage.setItem(CALLS_KEY, JSON.stringify(calls)); }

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
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

function contactById(id) { return contacts.find(function (x) { return x.id === id; }); }
function lastMsg(c) { return c.messages[c.messages.length - 1]; }

function memberName(mid) {
  const mem = GROUP_MEMBERS.find(function (x) { return x.id === mid; });
  return mem ? mem.name : "";
}

function groupStatusText() {
  return GROUP_MEMBERS.map(function (m) { return m.name.split(" ")[0]; }).join(", ");
}

function groupSvg() {
  return '<svg viewBox="0 0 44 44" width="28" height="28"><circle cx="16" cy="18" r="9" fill="#fff" opacity="0.95"/><circle cx="28" cy="26" r="9" fill="#fff" opacity="0.75"/></svg>';
}

function avatarHtml(c, i) {
  if (c.group) {
    return '<div class="avatar group-av" style="background:' + COLORS[0] + '">' + groupSvg() + '</div>';
  }
  return '<div class="avatar" style="background:' + COLORS[i % COLORS.length] + '">' + initials(c.name) + '</div>';
}

function setChatAvatar(c, i) {
  chatAvatar.textContent = "";
  if (c.group) {
    chatAvatar.innerHTML = groupSvg();
    chatAvatar.style.background = COLORS[0];
  } else {
    chatAvatar.textContent = initials(c.name);
    chatAvatar.style.background = COLORS[i % COLORS.length];
  }
}

function previewText(c, m) {
  if (!m) return "";
  let t = "";
  if (m.type === "voice") t = "🎤 Voice message";
  else if (m.type === "image") t = "📷 Photo";
  else t = m.text || "";
  if (c && c.group && m.from === "them" && m.sender) t = memberName(m.sender).split(" ")[0] + ": " + t;
  return t;
}

function starTotal() {
  let n = 0;
  contacts.forEach(function (c) { c.messages.forEach(function (m) { if (m.star) n++; }); });
  return n;
}

function contactRow(c) {
  const i = contacts.indexOf(c);
  const last = lastMsg(c);
  const div = document.createElement("div");
  div.className = "contact" + (c.id === activeId ? " active" : "");
  div.innerHTML =
    '<div class="avatar-wrap">' + avatarHtml(c, i) + (ONLINE.indexOf(c.id) !== -1 && !c.group ? '<span class="online-dot"></span>' : "") + '</div>' +
    '<div class="contact-info">' +
      '<div class="contact-top"><span class="contact-name">' + c.name + '</span>' +
      '<span class="contact-time">' + (last ? fmtTime(last.t) : "") + '</span></div>' +
      '<div class="contact-preview">' + esc(previewText(c, last)) + '</div>' +
    '</div>' +
    (c.muted ? '<span class="mute-ico" title="Muted">🔕</span>' : "") +
    (c.pinned ? '<span class="pin-ico" title="Pinned">📌</span>' : "") +
    (c.unread ? '<span class="badge">' + c.unread + '</span>' : "") +
    '<button class="row-menu" type="button" title="Chat options">⋮</button>';
  div.onclick = function () { openChat(c.id); };
  div.querySelector(".row-menu").onclick = function (ev) {
    ev.stopPropagation();
    openContactMenu(c.id, ev.currentTarget);
  };
  return div;
}

function renderContacts() {
  const q = searchEl.value.trim().toLowerCase();
  contactsEl.innerHTML = "";
  const visible = contacts.filter(function (c) { return !c.archived; });
  const sorted = visible.slice().sort(function (a, b) { return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0); });
  sorted.forEach(function (c) {
    if (q && c.name.toLowerCase().indexOf(q) === -1) return;
    contactsEl.appendChild(contactRow(c));
  });
  const archived = contacts.filter(function (c) { return c.archived; });
  if (archived.length) {
    const head = document.createElement("div");
    head.className = "archived-head";
    head.textContent = "Archived";
    contactsEl.appendChild(head);
    archived.forEach(function (c) {
      if (q && c.name.toLowerCase().indexOf(q) === -1) return;
      contactsEl.appendChild(contactRow(c));
    });
  }
  const n = starTotal();
  starredCount.textContent = n ? "(" + n + ")" : "";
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

function renderCalls() {
  callsList.innerHTML = "";
  const sorted = calls.slice().sort(function (a, b) { return b.t - a.t; });
  if (!sorted.length) {
    callsList.innerHTML = '<div class="calls-empty">No calls yet</div>';
    return;
  }
  sorted.forEach(function (cl) {
    const c = contactById(cl.cid);
    if (!c) return;
    const missed = cl.dir === "missed";
    const div = document.createElement("div");
    div.className = "call-row";
    div.innerHTML =
      '<div class="avatar-wrap">' + avatarHtml(c, contacts.indexOf(c)) + '</div>' +
      '<div class="contact-info"><div class="contact-name' + (missed ? " missed" : "") + '">' + c.name + '</div>' +
      '<div class="call-meta">' + (cl.type === "video" ? "📹" : "📞") + " " + (missed ? "Missed" : cl.dir === "outgoing" ? "Outgoing" : "Incoming") + (cl.dur ? " · " + fmtDur(cl.dur) : "") + '</div></div>' +
      '<span class="contact-time">' + fmtAgo(cl.t) + '</span>';
    div.onclick = function () { openCall(c.id, cl.type); };
    callsList.appendChild(div);
  });
}

function showTab(tab) {
  currentTab = tab;
  tabChats.classList.toggle("active", tab === "chats");
  tabStatus.classList.toggle("active", tab === "status");
  tabCalls.classList.toggle("active", tab === "calls");
  const isStatus = tab === "status";
  const isCalls = tab === "calls";
  contactsEl.hidden = isStatus || isCalls;
  searchBox.hidden = isStatus || isCalls;
  starredLink.hidden = isStatus || isCalls;
  statusListEl.hidden = !isStatus;
  callsList.hidden = !isCalls;
  starredView.hidden = true;
  if (isStatus) renderStatus();
  if (isCalls) renderCalls();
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

function highlightText(text, q) {
  const e = esc(text);
  if (!q) return e;
  const eq = esc(q);
  const idx = e.toLowerCase().indexOf(eq.toLowerCase());
  if (idx === -1) return e;
  return e.slice(0, idx) + "<mark>" + e.slice(idx, idx + eq.length) + "</mark>" + e.slice(idx + eq.length);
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
  const q = chatSearchQ.trim().toLowerCase();
  searchHits = [];
  c.messages.forEach(function (m, idx) {
    const div = document.createElement("div");
    div.className = "msg " + (m.from === "me" ? "out" : "in");
    div.dataset.idx = idx;
    let body = "";
    if (m.fwd) body += '<div class="fwd-label">Forwarded</div>';
    if (c.group && m.from === "them" && m.sender) {
      const mem = GROUP_MEMBERS.find(function (x) { return x.id === m.sender; });
      if (mem) body += '<div class="sender-name" style="color:' + mem.color + '">' + mem.name + '</div>';
    }
    if (m.quote) body += '<div class="quote"><span class="quote-name">' + esc(m.quote.name) + '</span><span class="quote-text">' + esc(m.quote.text) + '</span></div>';
    let isHit = false;
    if (m.type === "image") {
      div.classList.add("img-msg");
      body += '<img class="msg-img" src="' + m.data + '" alt="Photo">';
    } else if (m.type === "voice") {
      div.classList.add("voice-msg");
      body += '<button class="voice-play" type="button">▶</button><span class="voice-dur">' + fmtDur(m.dur || 0) + "</span>";
    } else {
      if (q && (m.text || "").toLowerCase().indexOf(q) !== -1) isHit = true;
      body += '<span class="msg-text">' + highlightText(m.text || "", chatSearchQ.trim()) + '</span>';
    }
    if (isHit) { div.classList.add("search-hit"); searchHits.push(idx); }
    let meta = '<span class="msg-meta">' + (m.star ? '<span class="star-ico">⭐</span>' : "") + (m.expires ? '🕐 ' : "") + fmtTime(m.t);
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
    let pressX = 0;
    let pressY = 0;
    div.addEventListener("touchstart", function (e) {
      const t = e.touches[0];
      pressX = t.clientX;
      pressY = t.clientY;
      pressTimer = setTimeout(function () { openCtxMenu(pressX, pressY, c.id, idx); }, 600);
    }, { passive: true });
    div.addEventListener("touchend", function () { if (pressTimer) clearTimeout(pressTimer); });
    div.addEventListener("touchmove", function () { if (pressTimer) clearTimeout(pressTimer); });
    div.addEventListener("contextmenu", function (e) {
      e.preventDefault();
      openCtxMenu(e.clientX, e.clientY, c.id, idx);
    });
    const playBtn = div.querySelector(".voice-play");
    if (playBtn) {
      playBtn.onclick = function (ev) {
        ev.stopPropagation();
        toggleVoice(m.data, playBtn);
      };
    }
    const img = div.querySelector(".msg-img");
    if (img) {
      img.onclick = function (ev) {
        ev.stopPropagation();
        openLightbox(m.data);
      };
    }
    messagesEl.appendChild(div);
  });
  messagesEl.scrollTop = messagesEl.scrollHeight;
  updateSearchCount();
  if (!infoPanel.hidden) renderInfoMedia();
}

function placeMenu(el, x, y) {
  el.hidden = false;
  const w = el.offsetWidth || 200;
  const h = el.offsetHeight || 200;
  el.style.left = Math.max(8, Math.min(x, window.innerWidth - w - 8)) + "px";
  el.style.top = Math.max(8, Math.min(y, window.innerHeight - h - 8)) + "px";
}

function senderLabel(c, m) {
  if (m.from === "me") return "You";
  if (c.group && m.sender) return memberName(m.sender);
  return c.name;
}

function openCtxMenu(x, y, cid, idx) {
  ctxTarget = { cid: cid, idx: idx };
  const c = contactById(cid);
  const m = c.messages[idx];
  ctxMenu.innerHTML = "";
  const items = [
    { label: "↩️ Reply", danger: false, fn: function () { startReply(cid, idx); } },
    { label: "➡️ Forward", danger: false, fn: function () { openForward(idx); } },
    { label: m.star ? "⭐ Unstar" : "⭐ Star", danger: false, fn: function () { m.star = !m.star; save(); renderMessages(); renderContacts(); } },
    { label: "📋 Copy", danger: false, fn: function () { copyText(m); } },
    { label: "🗑️ Delete", danger: true, fn: function () { c.messages.splice(idx, 1); save(); renderMessages(); renderContacts(); } }
  ];
  items.forEach(function (it) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ctx-item" + (it.danger ? " danger" : "");
    b.textContent = it.label;
    b.onclick = function () { ctxMenu.hidden = true; it.fn(); };
    ctxMenu.appendChild(b);
  });
  placeMenu(ctxMenu, x, y);
}

function startReply(cid, idx) {
  const c = contactById(cid);
  const m = c.messages[idx];
  replyQuote = { cid: cid, idx: idx, name: senderLabel(c, m), text: previewText(c, m) };
  replyName.textContent = replyQuote.name;
  replyText.textContent = replyQuote.text;
  replyStrip.hidden = false;
  msgInput.focus();
}

function clearReply() {
  replyQuote = null;
  replyStrip.hidden = true;
}

function copyText(m) {
  const text = m.type ? previewText(contactById(activeId), m) : (m.text || "");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(function () {});
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
  }
}

function openForward(idx) {
  fwdTarget = idx;
  fwdList.innerHTML = "";
  contacts.forEach(function (t) {
    const row = document.createElement("div");
    row.className = "fwd-row";
    row.innerHTML = avatarHtml(t, contacts.indexOf(t)) + "<span>" + t.name + "</span>";
    row.onclick = function () { forwardTo(t.id); };
    fwdList.appendChild(row);
  });
  fwdModal.hidden = false;
}

function forwardTo(tid) {
  const c = contactById(activeId);
  const src = c.messages[fwdTarget];
  const t = contactById(tid);
  const copy = { from: "me", t: Date.now(), status: "sent", fwd: true };
  if (src.type === "image") { copy.type = "image"; copy.data = src.data; }
  else if (src.type === "voice") { copy.type = "voice"; copy.data = src.data; copy.dur = src.dur; }
  else { copy.text = src.text; }
  t.messages.push(copy);
  scheduleExpiry(t, copy);
  save();
  fwdModal.hidden = true;
  renderContacts();
  setTimeout(function () { copy.status = "delivered"; save(); if (activeId === t.id) renderMessages(); }, 1000);
  setTimeout(function () { copy.status = "read"; save(); if (activeId === t.id) renderMessages(); }, 2000);
  if (tid === activeId) renderMessages();
}

function openContactMenu(cid, anchor) {
  contactMenuTarget = cid;
  const c = contactById(cid);
  contactMenu.innerHTML = "";
  const items = [
    { label: c.pinned ? "📌 Unpin chat" : "📌 Pin chat", fn: function () { c.pinned = !c.pinned; save(); renderContacts(); } },
    { label: c.muted ? "🔔 Unmute" : "🔕 Mute", fn: function () { c.muted = !c.muted; save(); renderContacts(); } },
    { label: c.archived ? "📂 Unarchive" : "📥 Archive", fn: function () { c.archived = !c.archived; save(); renderContacts(); } }
  ];
  items.forEach(function (it) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cm-item";
    b.textContent = it.label;
    b.onclick = function () { contactMenu.hidden = true; it.fn(); };
    contactMenu.appendChild(b);
  });
  const r = anchor.getBoundingClientRect();
  placeMenu(contactMenu, r.left - 140, r.bottom + 4);
}

function showStarred(show) {
  starredView.hidden = !show;
  contactsEl.hidden = show;
  searchBox.hidden = show;
  starredLink.hidden = show;
  if (show) renderStarred();
}

function renderStarred() {
  starredView.innerHTML = '<div class="starred-head"><button id="starredBack" class="icon-btn" type="button">←</button><span>Starred messages</span></div>';
  let count = 0;
  contacts.forEach(function (c) {
    c.messages.forEach(function (m, idx) {
      if (!m.star) return;
      count++;
      const div = document.createElement("div");
      div.className = "starred-item";
      div.innerHTML = '<div class="starred-chat">' + c.name + ' · ' + fmtTime(m.t) + '</div><div class="starred-text">' + esc(previewText(c, m)) + '</div>';
      div.onclick = function () { showStarred(false); openChat(c.id); flashMessage(idx); };
      starredView.appendChild(div);
    });
  });
  if (!count) {
    const d = document.createElement("div");
    d.className = "starred-empty";
    d.textContent = "No starred messages yet";
    starredView.appendChild(d);
  }
  document.getElementById("starredBack").onclick = function () { showStarred(false); };
}

function flashMessage(idx) {
  setTimeout(function () {
    const el = messagesEl.querySelector('[data-idx="' + idx + '"]');
    if (el) {
      el.classList.add("flash");
      el.scrollIntoView({ block: "center" });
      setTimeout(function () { el.classList.remove("flash"); }, 2000);
    }
  }, 50);
}

function openInfo() {
  const c = contactById(activeId);
  if (!c) return;
  infoAvatar.innerHTML = avatarHtml(c, contacts.indexOf(c));
  infoName.textContent = c.name;
  infoStatus.textContent = c.group ? GROUP_MEMBERS.length + " members" : (ONLINE.indexOf(c.id) !== -1 ? "online" : "last seen today at " + fmtTime(lastMsg(c) ? lastMsg(c).t : Date.now()));
  renderInfoMedia();
  updateInfoToggles();
  infoPanel.hidden = false;
}

function renderInfoMedia() {
  const c = contactById(activeId);
  if (!c) return;
  infoMedia.innerHTML = "";
  const items = c.messages.filter(function (m) { return m.type === "image" || m.type === "voice"; });
  if (!items.length) {
    infoMedia.innerHTML = '<div class="info-empty">No media yet</div>';
    return;
  }
  items.forEach(function (m) {
    const d = document.createElement("div");
    d.className = "media-thumb";
    if (m.type === "image") {
      d.innerHTML = '<img src="' + m.data + '" alt="Photo">';
      d.onclick = function () { openLightbox(m.data); };
    } else {
      d.innerHTML = '<span class="media-voice">🎤 ' + fmtDur(m.dur || 0) + '</span>';
    }
    infoMedia.appendChild(d);
  });
}

function updateInfoToggles() {
  const c = contactById(activeId);
  if (!c) return;
  infoMute.textContent = c.muted ? "🔕 Mute notifications: On" : "🔔 Mute notifications: Off";
  infoMute.classList.toggle("on", !!c.muted);
  infoDisappearing.textContent = c.disappearing ? "🕐 Disappearing messages: On (10s)" : "🕐 Disappearing messages: Off";
  infoDisappearing.classList.toggle("on", !!c.disappearing);
}

function exportChat() {
  const c = contactById(activeId);
  if (!c) return;
  const lines = ["Chat with " + c.name, "Exported: " + new Date().toLocaleString(), ""];
  c.messages.forEach(function (m) {
    lines.push("[" + fmtTime(m.t) + "] " + senderLabel(c, m) + ": " + previewText(c, m));
  });
  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Chat with " + c.name.replace(/\s+/g, "-") + ".txt";
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
}

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.hidden = false;
}

function toggleChatSearch() {
  chatSearchBar.hidden = !chatSearchBar.hidden;
  if (chatSearchBar.hidden) {
    chatSearchQ = "";
    searchIdx = -1;
    renderMessages();
  } else {
    chatSearchInput.focus();
  }
}

function runChatSearch() {
  chatSearchQ = chatSearchInput.value;
  searchIdx = -1;
  renderMessages();
  if (searchHits.length) jumpSearch(0);
}

function jumpSearch(i) {
  if (!searchHits.length) return;
  searchIdx = (i + searchHits.length) % searchHits.length;
  const els = messagesEl.querySelectorAll(".msg.search-hit");
  const el = els[searchIdx];
  messagesEl.querySelectorAll(".msg.search-current").forEach(function (x) { x.classList.remove("search-current"); });
  if (el) {
    el.classList.add("search-current");
    el.scrollIntoView({ block: "center" });
  }
  updateSearchCount();
}

function updateSearchCount() {
  if (chatSearchBar.hidden) return;
  searchCount.textContent = searchHits.length ? (searchIdx + 1) + " of " + searchHits.length + " results" : (chatSearchQ ? "No results" : "");
}

function scheduleExpiry(c, m) {
  if (!c.disappearing) return;
  m.expires = Date.now() + 10000;
  setTimeout(function () {
    const i = c.messages.indexOf(m);
    if (i !== -1) {
      c.messages.splice(i, 1);
      save();
      if (activeId === c.id) renderMessages();
      renderContacts();
    }
  }, 10000);
}

function openCall(cid, type) {
  const c = contactById(cid);
  if (!c) return;
  callActive = { cid: cid, type: type, secs: 0 };
  callAvatar.innerHTML = avatarHtml(c, contacts.indexOf(c));
  callName.textContent = c.name;
  callStatus.textContent = "Ringing...";
  callTimerEl.textContent = "";
  callVideoArea.hidden = type !== "video";
  callScreen.hidden = false;
  callMuteBtn.classList.remove("active");
  callSpeakerBtn.classList.remove("active");
  if (callRingTimeout) clearTimeout(callRingTimeout);
  if (callTickInterval) clearInterval(callTickInterval);
  callRingTimeout = setTimeout(function () {
    if (!callActive) return;
    callStatus.textContent = type === "video" ? "Video call" : "Voice call";
    callTimerEl.textContent = "00:00";
    callTickInterval = setInterval(function () {
      if (!callActive) return;
      callActive.secs++;
      callTimerEl.textContent = fmtDur(callActive.secs);
    }, 1000);
  }, 1500);
}

function endCall() {
  if (callRingTimeout) { clearTimeout(callRingTimeout); callRingTimeout = null; }
  if (callTickInterval) { clearInterval(callTickInterval); callTickInterval = null; }
  const a = callActive;
  callActive = null;
  callScreen.hidden = true;
  if (a) {
    calls.unshift({ cid: a.cid, type: a.type, dir: "outgoing", dur: a.secs, t: Date.now() });
    saveCalls();
    if (currentTab === "calls") renderCalls();
  }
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
  setChatAvatar(c, i);
  chatName.textContent = c.name;
  chatStatus.textContent = c.group ? groupStatusText() : "online";
  chatEmpty.hidden = true;
  chatView.hidden = false;
  infoPanel.hidden = true;
  chatSearchBar.hidden = true;
  chatSearchQ = "";
  searchIdx = -1;
  chatSearchInput.value = "";
  clearReply();
  appEl.classList.add("chat-open");
  renderContacts();
  renderMessages();
  msgInput.focus();
}

function nextGroupReplier(c) {
  for (let k = 0; k < GROUP_REPLIES.length; k++) {
    const r = GROUP_REPLIES[c.ri % GROUP_REPLIES.length];
    c.ri = (c.ri + 1) % GROUP_REPLIES.length;
    if (r.mid !== c.lastReplier) { c.lastReplier = r.mid; return r; }
  }
  return GROUP_REPLIES[0];
}

function pushMyMessage(msg) {
  const c = contactById(activeId);
  if (!c) return;
  c.messages.push(msg);
  scheduleExpiry(c, msg);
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
    let replier = null;
    let typingName = c.name.split(" ")[0];
    if (c.group) {
      replier = nextGroupReplier(c);
      typingName = memberName(replier.mid).split(" ")[0];
    }
    if (activeId === c.id) {
      chatStatus.textContent = typingName + " is typing...";
      const tip = document.createElement("div");
      tip.className = "typing";
      tip.id = "typingBubble";
      tip.textContent = typingName + " is typing...";
      messagesEl.appendChild(tip);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
    setTimeout(function () { reply(c, replier); }, 900 + Math.random() * 900);
  }, delay);
}

function sendMessage() {
  const text = msgInput.value.trim();
  if (!text || activeId === null) return;
  msgInput.value = "";
  emojiPanel.hidden = true;
  const msg = { from: "me", text: text, t: Date.now(), status: "sent" };
  if (replyQuote) {
    msg.quote = { name: replyQuote.name, text: replyQuote.text };
    clearReply();
  }
  pushMyMessage(msg);
}

function reply(c, replier) {
  const tip = document.getElementById("typingBubble");
  if (tip) tip.remove();
  let m;
  if (c.group && replier) {
    m = { from: "them", sender: replier.mid, text: replier.text, t: Date.now() };
  } else {
    const text = c.replies[c.ri % c.replies.length];
    c.ri = (c.ri + 1) % c.replies.length;
    m = { from: "them", text: text, t: Date.now() };
  }
  c.messages.push(m);
  scheduleExpiry(c, m);
  if (activeId !== c.id) c.unread = (c.unread || 0) + 1;
  save();
  renderContacts();
  if (activeId === c.id) {
    chatStatus.textContent = c.group ? groupStatusText() : "online";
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
tabCalls.onclick = function () { showTab("calls"); };
starredLink.onclick = function () { showStarred(true); };
backBtn.onclick = function () {
  activeId = null;
  appEl.classList.remove("chat-open");
  chatView.hidden = true;
  chatEmpty.hidden = false;
  infoPanel.hidden = true;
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
  if (!ctxMenu.hidden && !e.target.closest("#ctxMenu")) ctxMenu.hidden = true;
  if (!contactMenu.hidden && !e.target.closest("#contactMenu") && !e.target.closest(".row-menu")) contactMenu.hidden = true;
});
attachBtn.onclick = function () { imgInput.click(); };
imgInput.addEventListener("change", function () {
  const file = imgInput.files && imgInput.files[0];
  imgInput.value = "";
  if (!file || activeId === null) return;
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
voiceCallBtn.onclick = function () { if (activeId !== null) openCall(activeId, "voice"); };
videoCallBtn.onclick = function () { if (activeId !== null) openCall(activeId, "video"); };
callEndBtn.onclick = endCall;
callMuteBtn.onclick = function () { callMuteBtn.classList.toggle("active"); };
callSpeakerBtn.onclick = function () { callSpeakerBtn.classList.toggle("active"); };
chatSearchBtn.onclick = toggleChatSearch;
chatSearchInput.addEventListener("input", runChatSearch);
searchUp.onclick = function () { jumpSearch(searchIdx - 1); };
searchDown.onclick = function () { jumpSearch(searchIdx + 1); };
searchClose.onclick = toggleChatSearch;
chatInfoEl.onclick = openInfo;
infoClose.onclick = function () { infoPanel.hidden = true; };
infoMute.onclick = function () {
  const c = contactById(activeId);
  if (!c) return;
  c.muted = !c.muted;
  save();
  updateInfoToggles();
  renderContacts();
};
infoDisappearing.onclick = function () {
  const c = contactById(activeId);
  if (!c) return;
  c.disappearing = !c.disappearing;
  save();
  updateInfoToggles();
};
infoExport.onclick = exportChat;
fwdClose.onclick = function () { fwdModal.hidden = true; };
fwdModal.addEventListener("click", function (e) { if (e.target === fwdModal) fwdModal.hidden = true; });
lightbox.onclick = function () { lightbox.hidden = true; };
replyCancel.onclick = clearReply;

if (localStorage.getItem(DARK_KEY) === "1") {
  document.body.classList.add("dark");
  darkBtn.textContent = "☀️";
}

applyWallpaper(localStorage.getItem(WP_KEY) || "doodle");
buildEmojiPanel();
buildWpMenu();
renderContacts();
renderStatus();
