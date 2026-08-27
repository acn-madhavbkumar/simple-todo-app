// Persistence via localStorage.
var STORAGE_KEY = 'todos';

function save(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function load() {
  var raw = localStorage.getItem(STORAGE_KEY);
  return JSON.parse(raw);
}

module.exports = { save, load };
