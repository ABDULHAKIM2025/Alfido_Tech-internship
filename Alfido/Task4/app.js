document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('task-form');
    const input = document.getElementById('task-input');
    const list = document.getElementById('task-list');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        addTask();
    });

    function addTask() {
        const text = input.value.trim();
        if (!text) {
            input.value = '';
            input.focus();
            return;
        }

        const li = document.createElement('li');
        li.className = 'task-item';

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = text;

        const btn = document.createElement('button');
        btn.className = 'delete-btn';
        btn.type = 'button';
        btn.setAttribute('aria-label', `Delete task ${text}`);
        btn.textContent = '✖';
        btn.addEventListener('click', () => {
            li.remove();
        });

        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);

        input.value = '';
        input.focus();
    }

    // Optional: keyboard shortcut to focus input ("n")
    document.addEventListener('keydown', (e) => {
        if (e.key === 'n' && document.activeElement !== input) {
            e.preventDefault();
            input.focus();
        }
    });
});
