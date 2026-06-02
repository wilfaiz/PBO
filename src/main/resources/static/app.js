const form = document.getElementById('guestForm');
const statusEl = document.getElementById('status');
const messagesEl = document.getElementById('messages');
const countBadge = document.getElementById('countBadge');
const viewMessagesBtn = document.getElementById('viewMessagesBtn');

function escapeHtml(str) {
    return String(str)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function formatDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    return new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short'
    }).format(date);
}

function setStatus(message, error = false) {
    statusEl.textContent = message;
    statusEl.style.color = error ? '#b42318' : '#1d4e89';
}

async function loadMessages() {
    messagesEl.innerHTML = '<div class="message-card"><p>Loading messages...</p></div>';

    try {
        const response = await fetch('/api/messages');
        if (!response.ok) {
            throw new Error('Gagal memuat pesan.');
        }

        const data = await response.json();
        countBadge.textContent = `${data.length} message${data.length === 1 ? '' : 's'}`;

        if (data.length === 0) {
            messagesEl.innerHTML = '<div class="message-card"><p>Belum ada pesan. Jadilah yang pertama!</p></div>';
            return;
        }

        messagesEl.innerHTML = data.map(item => {
            const liked = localStorage.getItem(`liked_${item.id}`) === 'true';

            return `
                <article class="message-card">
                    <h4>${escapeHtml(item.name)}</h4>

                    <div class="message-meta">
                        ${escapeHtml(item.email)}
                        •
                        ${escapeHtml(formatDate(item.createdAt))}
                    </div>

                    <p>${escapeHtml(item.message)}</p>

                    <button
                        class="like-btn ${liked ? 'liked' : ''}"
                        onclick="toggleLike(${item.id})">
                        ${liked ? '❤️' : '🤍'} ${item.likes ?? 0}
                    </button>
                </article>
            `;
        }).join('');
    } catch (error) {
        messagesEl.innerHTML = '<div class="message-card"><p>Gagal mengambil data pesan.</p></div>';
        setStatus(error.message, true);
    }
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('Menyimpan pesan...');

    const payload = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        message: document.getElementById('message').value.trim()
    };

    try {
        const response = await fetch('/api/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(result.error || 'Pesan gagal disimpan.');
        }

        form.reset();
        setStatus('Pesan berhasil disimpan!');
        await loadMessages();
    } catch (error) {
        setStatus(error.message, true);
    }
});

window.toggleLike = async function(id) {
    const liked = localStorage.getItem(`liked_${id}`) === 'true';
    const endpoint = liked ? 'unlike' : 'like';

    try {
        const response = await fetch(`/api/messages/${id}/${endpoint}`, {
            method: 'PUT'
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(result.error || 'Gagal update like.');
        }

        localStorage.setItem(`liked_${id}`, String(!liked));
        await loadMessages();
    } catch (error) {
        console.error(error);
    }
};

viewMessagesBtn.addEventListener('click', () => {
    document.querySelector('.messages-section')
        .scrollIntoView({ behavior: 'smooth', block: 'start' });
});

loadMessages();