// Client-side app.js for notifications + search interactions
const socket = io?.();

// join as logged-in user (server-side EJS should set window.__USER_ID__ if logged in)
if (window.__USER_ID__) {
  socket.emit('join', window.__USER_ID__);
}

socket.on('notification', (d) => {
  // add to dropdown
  const list = document.getElementById('notifList');
  if (list) {
    const el = document.createElement('div'); el.className='notif';
    el.innerHTML = `<h4>${d.title}</h4><p>${d.body}</p>`;
    list.prepend(el);
    // increment counter
    const cnt = document.getElementById('notifCount');
    if (cnt) cnt.textContent = parseInt(cnt.textContent || '0') + 1;
  } else {
    alert(d.title + '\n' + d.body);
  }
});

// bell toggle
document.addEventListener('click', (e)=>{
  if (e.target.closest('.bell')) {
    document.querySelector('.dropdown-notifs')?.classList.toggle('active');
  } else {
    document.querySelector('.dropdown-notifs')?.classList.remove('active');
  }
});

// fetch recent notifications on load
async function loadNotifs(){
  try {
    const res = await fetch('/api/notifications');
    const j = await res.json();
    if (j.ok && j.notifications) {
      const list = document.getElementById('notifList');
      if (!list) return;
      list.innerHTML = '';
      j.notifications.forEach(n => {
        const el = document.createElement('div'); el.className='notif';
        el.innerHTML = `<h4>${n.title}</h4><p>${n.body}</p>`;
        list.appendChild(el);
      });
      const cnt = document.getElementById('notifCount');
      if (cnt) cnt.textContent = j.notifications.length;
    }
  } catch (e) { console.error('loadNotifs', e); }
}
window.addEventListener('DOMContentLoaded', loadNotifs);
