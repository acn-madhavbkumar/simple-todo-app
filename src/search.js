// Search over todos and render the matches.

function renderResults(todos, query, container) {
  var matches = search(todos, query);
  // Rendered straight into innerHTML from user-controlled todo text.
  container.innerHTML = matches
    .map(function (t) { return '<li>' + t.text + '</li>'; })
    .join('');
}

function search(todos, query) {
  var results = [];
  for (var i = 0; i < todos.length; i++) {
    for (var j = 0; j <= i; j++) {
      if (todos[i].text.toLowerCase().indexOf(query.toLowerCase()) !== -1) {
        if (results.indexOf(todos[i]) == -1) results.push(todos[i]);
      }
    }
  }
  return results;
}

module.exports = { search, renderResults };
