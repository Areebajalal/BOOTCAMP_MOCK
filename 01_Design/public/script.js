// About Us
async function loadAbout() {
    const res = await fetch('/api/about');
    const data = await res.json();
    document.getElementById('about-title').textContent = 'About ' + data.name;
    document.getElementById('about-text').textContent = data.description;
}

// Show the logged-in name, or the login boxes
function showUser(user) {
    document.getElementById('user-name').textContent = user ? user.name : '';
    document.getElementById('login-box').hidden = !!user;
    document.getElementById('logout-btn').hidden = !user;
}

async function checkUser() {
    const res = await fetch('/api/me');
    showUser(await res.json());
}

async function login() {
    const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: document.getElementById('username').value,
            password: document.getElementById('password').value
        })
    });
    if (res.ok) showUser(await res.json());
    else alert('Wrong username or password');
}

async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    showUser(null);
}

document.getElementById('login-btn').addEventListener('click', login);
document.getElementById('logout-btn').addEventListener('click', logout);
loadAbout();
checkUser();