import { getTodos, addTodo, toggleTodoStatus, deleteTodoItem } from './todo.js';

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const filterButtons = document.querySelectorAll('.filters button');

let currentFilter = 'all';

function render() {
    todoList.innerHTML = '';
    const items = getTodos(currentFilter);

    items.forEach(todo => {
        const li = document.createElement('li');
        if (todo.completed) {
            li.classList.add('completed');
        }

        const span = document.createElement('span');
        span.textContent = todo.text;
        span.addEventListener('click', () => {
            toggleTodoStatus(todo.id);
            render();
        });

        const btn = document.createElement('button');
        btn.className = 'delete-btn';
        btn.textContent = '❌';
        btn.addEventListener('click', () => {
            deleteTodoItem(todo.id);
            render();
        });

        li.appendChild(span);
        li.appendChild(btn);
        todoList.appendChild(li);
    });
}

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) {
        return;
    }

    addTodo(text);
    todoInput.value = '';
    render();
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        if (e.target.id === 'filter-all') currentFilter = 'all';
        if (e.target.id === 'filter-active') currentFilter = 'active';
        if (e.target.id === 'filter-completed') currentFilter = 'completed';

        render();
    });
});

render();