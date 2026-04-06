const express = require('express');
const app = express();

app.set('view engine', 'ejs');

const sorted = [
  { name: 'my-gist', isGist: true },
  { name: 'my-repo', isGist: false },
  { name: 'another-gist', isGist: true },
];

app.get('/', (req, res) => {
  res.render('index', { sorted });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
