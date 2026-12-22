:root {
    --bg: #090b10;
    --panel: #10141d;
    --panel2: #171d29;
    --border: #252d3b;
    --text: #edf1f8;
    --muted: #8994a7;
    --accent: #8b7cff;
    --accent2: #5e9cff;
}

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: system-ui, sans-serif;
}

button, textarea {
    font: inherit;
}

button {
    cursor: pointer;
}

.app {
    display: flex;
    min-height: 100dvh;
}

.sidebar {
    width: 255px;
    background: #0d1119;
    border-left: 1px solid var(--border);
    padding: 22px 16px;
    display: flex;
    flex-direction: column;
    gap: 25px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
}

.logo, .welcome-logo {
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, #8173ff, #477cdb);
    border-radius: 13px;
    font-weight: 900;
    color: white;
}

.logo {
    width: 43px;
    height: 43px;
    font-size: 23px;
}

.brand h2 {
    margin: 0;
    font-size: 17px;
    letter-spacing: 1px;
}

.brand small, .topbar small {
    display: block;
    color: var(--muted);
    font-size: 11px;
    margin-top: 3px;
}

.new-chat {
    padding: 13px;
    color: white;
    background: var(--panel2);
    border: 1px solid var(--border);
    border-radius: 11px;
}

.nav {
    display: grid;
    gap: 8px;
}

.nav-item {
    padding: 13px;
    border: 0;
    border-radius: 9px;
    text-align: right;
    background: transparent;
    color: var(--muted);
}

.nav-item.active, .nav-item:hover {
    background: #1c2332;
    color: white;
}

.sidebar-bottom {
    margin-top: auto;
    color: var(--muted);
    font-size: 12px;
}

.status-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #42d69b;
    margin-left: 7px;
}

.main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
}

.topbar {
    height: 72px;
    border-bottom: 1px solid var(--border);
    padding: 0 25px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.version {
    font-size: 10px;
    color: var(--accent);
    letter-spacing: 1px;
}

.view {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
}

.hidden {
    display: none !important;
}

.welcome {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 25px;
    text-align: center;
}

.welcome-logo {
    width: 76px;
    height: 76px;
    font-size: 38px;
    border-radius: 23px;
    box-shadow: 0 0 50px #7162ff35;
}

.welcome h1 {
    margin-bottom: 8px;
    font-size: 29px;
}

.welcome h1 span {
    color: var(--accent);
}

.welcome p, .memory-header p {
    color: var(--muted);
}

.notice {
    margin-top: 20px;
    padding: 12px 16px;
    border: 1px solid var(--border);
    background: var(--panel);
    color: var(--muted);
    border-radius: 10px;
    font-size: 12px;
    max-width: 420px;
}

.messages {
    flex: 1;
    overflow-y: auto;
    padding: 25px max(20px, 10%);
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.message {
    max-width: 85%;
    padding: 13px 16px;
    border-radius: 15px;
    line-height: 1.8;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
}

.message.user {
    align-self: flex-start;
    background: #292344;
    border: 1px solid #51418b;
}

.message.bot {
    align-self: flex-end;
    background: var(--panel2);
    border: 1px solid var(--border);
}

.message-label {
    font-size: 10px;
    color: var(--muted);
    margin-bottom: 5px;
}

.composer {
    margin: 15px auto 0;
    width: min(90%, 760px);
    padding: 9px;
    display: flex;
    gap: 10px;
    align-items: center;
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 15px;
}

.composer textarea {
    flex: 1;
    resize: none;
    border: 0;
    outline: none;
    background: transparent;
    color: white;
    padding: 10px;
    max-height: 130px;
}

.composer button {
    width: 43px;
    height: 43px;
    border: 0;
    border-radius: 11px;
    color: white;
    font-size: 23px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
}

.composer button:disabled {
    opacity: .5;
}

.disclaimer {
    text-align: center;
    color: #657084;
    font-size: 10px;
    padding: 10px;
}

.memory-header {
    padding: 30px;
}

.memory-count {
    margin: 25px 0;
    padding: 20px;
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 13px;
    width: fit-content;
    min-width: 150px;
}

.memory-count span {
    display: block;
    font-size: 32px;
    color: var(--accent);
    font-weight: bold;
}

.memory-count small {
    color: var(--muted);
}

#refreshMemory {
    padding: 10px 15px;
    background: var(--panel2);
    border: 1px solid var(--border);
    color: white;
    border-radius: 9px;
}

.memory-list {
    padding: 0 30px 30px;
    display: grid;
    gap: 12px;
}

.memory-card {
    padding: 16px;
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow-wrap: anywhere;
}

.memory-card small {
    display: block;
    color: var(--muted);
    margin-top: 9px;
    font-size: 11px;
}

@media (max-width: 650px) {
    .sidebar {
        width: 125px;
        min-width: 125px;
        padding: 15px 8px;
        align-items: center;
    }

    .brand {
        justify-content: center;
    }

    .brand > div:last-child,
    .sidebar-bottom {
        display: none;
    }

    .new-chat {
        display: block;
        width: 100%;
        font-size: 11px;
        padding: 10px 3px;
        white-space: normal;
        cursor: pointer;
    }

    .nav-item {
        font-size: 0;
        text-align: center;
        padding: 13px 8px;
    }

    .nav-item::first-letter {
        font-size: 18px;
    }

    .topbar {
        padding: 0 15px;
    }

    .messages {
        padding: 18px 12px;
    }

    .welcome h1 {
        font-size: 24px;
    }

    .memory-header {
        padding: 20px;
    }

    .memory-list {
        padding: 0 20px 20px;
    }
}