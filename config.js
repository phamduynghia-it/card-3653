// Khi xem mẫu trực tiếp, nội dung gốc nằm trong noi-dung.js.
const cardSettings = {"messages":["Happy new year 2027, người thương!","Chúc anh một năm mới thật nhiều may mắn.","Mong anh luôn mạnh khoẻ","bình an và thành công. ","Mọi cố gắng","đều được đền đáp xứng đáng."," Hy vọng chúng ta sẽ tiếp tục cùng nhau","viết nên những ngày thật đẹp❤️"],"messageIntervalMs":3800,"finalText":"Happy new year 2027","backgroundText":"H   a   p    p    y  N   e   w  Y   e   a   r   2   0   2   7","backgroundColor":"#ffa3e0","textColor":"#b3ccff","heartColor":"#ff69b4","music":"./assets/user_music.mp3"};

function toRgb(hex, fallback) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return fallback;
  const [r, g, b] = hex.slice(1).match(/../g).map(channel => parseInt(channel, 16));
  return { r, g, b };
}

const messageIntervalMs = Number(cardSettings.messageIntervalMs ?? countdownContent.messageIntervalMs);
const cardContent = {
  ...countdownContent,
  ...cardSettings,
  backgroundText: (cardSettings.backgroundText ?? countdownContent.backgroundText) || " ",
  messages: (cardSettings.messages ?? countdownContent.messages).filter(message => message.trim()),
  messageIntervalMs: Number.isFinite(messageIntervalMs) && messageIntervalMs > 0
    ? Math.min(7600, Math.max(3000, messageIntervalMs))
    : 3800,
  textColor: toRgb(cardSettings.textColor, countdownContent.textColor),
  heartColor: toRgb(cardSettings.heartColor, countdownContent.heartColor),
  music: cardSettings.music || ""
};
