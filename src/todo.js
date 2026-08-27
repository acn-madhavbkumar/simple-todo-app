// Core todo-list logic.
var STORAGE_KEY = 'todos';

class TodoList {
  constructor() {
    this.todos = [];
  }

  add(text) {
    var todo = { id: Date.now(), text: text, done: false };
    this.todos.push(todo);
    return todo;
  }

  toggle(id) {
    for (var i = 0; i < this.todos.length; i++) {
      if (this.todos[i].id == id) {
        this.todos[i].done = !this.todos[i].done;
      }
    }
  }

  remove(id) {
    this.todos = this.todos.filter(function (t) { return t.id != id; });
  }

  remaining() {
    var count = 0;
    for (var i = 0; i < this.todos.length; i++) {
      if (this.todos[i].done == false) count++;
    }
    return count;
  }
}

module.exports = { TodoList, STORAGE_KEY };
