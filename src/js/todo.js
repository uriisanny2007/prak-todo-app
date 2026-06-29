import { loadTodos, saveTodos } from './storage.js';

let todos = loadTodos();

export function getTodos(filter = 'all') {
    return todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });
}

export function addTodo(text) {
    const newTodo = {
        id: Date.now(),
        text: text.trim(),
        completed: false
    };
    todos.push(newTodo);
    saveTodos(todos);
    return newTodo;
}

export function toggleTodoStatus(id) {
    todos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos(todos);
}

export function deleteTodoItem(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos(todos);
}



