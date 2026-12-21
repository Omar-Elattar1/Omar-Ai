cat > frontend/script.js <<'EOF'
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const sendButton = document.getElementById("sendButton");

const chatView = document.getElementById("chatView");
const memoryView = document.getElementById("memoryView");
const pageTitle = document.getElementById("pageTitle");

function addMessage(role, content) {
    welcome.classList.add("hidden");

    const bubble = document.createElement("div");
    bubble.className = `message ${role}`;

    const label = document.createElement("div");
    label.className = "message-label";
    label.textContent = role === "user" ? "YOU" : "OMAR AI";

    const text = document.createElement("div");
    text.textContent = content;

    bubble.append(label, text);
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
}

async function checkConnection() {
    const status = document.getElementById("connection");

    try {
        const response = await fetch("/health");
        if (!response.ok) throw new Error("Offline");
        status.textContent = "النظام متصل";
    } catch {
        status.textContent = "غير متصل";
    }
}

chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = messageInput.value.trim();
    if (!message) return;

    addMessage("user", message);
    messageInput.value = "";
    sendButton.disabled = true;

    const loadingId = document.createElement("div");
    loadingId.className = "message bot";
    loadingId.textContent = "جاري معالجة الرسالة...";
    messages.appendChild(loadingId);

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        const data = await response.json();
        loadingId.remove();

        addMessage(
            "bot",
            data.response || data.error || "تم استلام الرسالة."
        );

    } catch (error) {
        loadingId.textContent = "تعذر الاتصال بالسيرفر. حاول مرة أخرى.";
        console.error(error);
    } finally {
        sendButton.disabled = false;
        messageInput.focus();
    }
});

document.getElementById("newChat").addEventListener("click", () => {
    messages.replaceChildren();
    welcome.classList.remove("hidden");
    messageInput.value = "";
});

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        const view = button.dataset.view;

        document.querySelectorAll(".nav-item").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        chatView.classList.toggle("hidden", view !== "chat");
        memoryView.classList.toggle("hidden", view !== "memory");

        pageTitle.textContent =
            view === "chat" ? "المحادثة" : "الذاكرة";

        if (view === "memory") {
            loadMemory();
        }
    });
});

async function loadMemory() {
    const list = document.getElementById("memoryList");
    const count = document.getElementById("memoryCount");

    list.textContent = "جاري تحميل الذاكرة...";

    try {
        const response = await fetch("/memory");
        if (!response.ok) throw new Error("Memory error");

        const data = await response.json();

        count.textContent = data.memory_count;
        list.replaceChildren();

        if (!data.memories || data.memories.length === 0) {
            list.textContent = "لا توجد ذكريات محفوظة حتى الآن.";
            return;
        }

        data.memories.slice().reverse().forEach(memory => {
            const card = document.createElement("div");
            card.className = "memory-card";

            const content = document.createElement("div");
            content.textContent = memory.content;

            const date = document.createElement("small");
            date.textContent = memory.created_at;

            card.append(content, date);
            list.appendChild(card);
        });

    } catch (error) {
        list.textContent = "تعذر تحميل الذاكرة.";
        console.error(error);
    }
}

document.getElementById("refreshMemory")
    .addEventListener("click", loadMemory);

messageInput.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        chatForm.requestSubmit();
    }
});

checkConnection();
EOF