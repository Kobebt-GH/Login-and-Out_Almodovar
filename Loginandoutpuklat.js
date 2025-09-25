let users = JSON.parse(localStorage.getItem('users')) || [
    { username: 'Kobe', password: 'Almodovar12345' }
];

document.getElementById('login-btn').addEventListener('click', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const user = users.find((user) => user.username === username && user.password === password);

    if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        document.getElementById('title').innerText = 'Login Successful. Welcome, ' + username;
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('logout-btn').style.display = 'block';
        document.getElementById('message').innerText = '';
    } else {
        document.getElementById('message').innerText = 'Unauthorized Access. Please Enter Again!!';
    }
});

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem('loggedInUser');
    document.getElementById('title').innerText = 'Login';
    document.getElementById('login-form').style.display = 'flex';
    document.getElementById('logout-btn').style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('message').innerText = '';
});

window.onload = () => {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (loggedInUser) {
        document.getElementById('title').innerText = 'Welcome, ' + loggedInUser.username;
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('logout-btn').style.display = 'block';
    }
};
