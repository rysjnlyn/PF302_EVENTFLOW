const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = input.value.trim();
    if(!text) return;

    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = text;

    const del = document.createElement('button');
    del.className = 'delete';
    del.type = 'button';
    del.textContent = 'X';

    li.append(span, del);
    list.appendChild(li);

    input.value = '';
    input.focus();
});

list.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if(!li) return;

    if (e.target.closest('.delete')) {
        li.remove();
        return;
    }

    li.classList.toggle('done');
});