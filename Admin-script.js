const sheetUrl = 'https://docs.google.com/spreadsheets/d/1VBeo7Bf114ILR0vjHAv5qM0s-3ALAeBBguA1VQBJITU/gviz/tq?tqx=out:json';

async function loadMessages() {
    const res = await fetch(sheetUrl);
    const text = await res.text();
    const json = JSON.parse(text.substring(47).slice(0, -2));
    const rows = json.table.rows.map(r => r.c.map(c => c ? c.v : ""));

    const grouped = {};
    rows.forEach(([name, phone, message, date, reply]) => {
        if (!grouped[phone]) grouped[phone] = [];
        grouped[phone].push({ name, message, date, reply });
    });

    const container = document.getElementById('messages-container');
    container.innerHTML = '';

    Object.entries(grouped).forEach(([phone, messages]) => {
        const div = document.createElement('div');
        div.className = 'group';

        const phoneDiv = document.createElement('div');
        phoneDiv.className = 'phone';
        phoneDiv.textContent = `کاربر ${messages[0].name} (${phone})`;
        div.appendChild(phoneDiv);

        messages.forEach(m => {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message';
            msgDiv.textContent = `پیام: ${m.message}`;
            div.appendChild(msgDiv);

            if (m.reply) {
                const replyDiv = document.createElement('div');
                replyDiv.className = 'reply';
                replyDiv.textContent = `پاسخ: ${m.reply}`;
                div.appendChild(replyDiv);
            }
        });

        const replyInput = document.createElement("textarea");
        replyInput.placeholder = "پاسخ دهید...";

        const replyBtn = document.createElement("button");
        replyBtn.textContent = "ارسال پاسخ";
        replyBtn.onclick = () => sendReply(phone, replyInput.value);

        div.appendChild(replyInput);
        div.appendChild(replyBtn);

        container.appendChild(div);
    });
}

function sendReply(phone, reply) {
    fetch('https://script.google.com/macros/s/AKfycbwnXURJt7Xqs2e8OqrAI76vcQZrFzLPKC_mWlj7xwbRGQQawqgYCyOQjDiQD9NaOa3K/exec', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, reply })
    })
    .then(res => res.text())
    .then(result => {
        alert("✅ پاسخ ارسال شد");
        loadMessages();
    })
    .catch(err => {
        alert("❌ خطا در ارسال پاسخ");
        console.error(err);
    });
}

window.onload = loadMessages;