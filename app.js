
const http = require('http');

const os = require('os');

const greeting = require('./greeting');

const username = os.userInfo().username;

const welcome = require('./welcome');

const server = http.createServer((req, res) => {

  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

  const date = new Date();
  res.write(`Дата и время запроса: ${date}\n`);

  res.write(`${greeting.getGreeting(username)}\n`);

  const myMath = require('./mymath');
  res.write(`sin(30) = ${myMath.sinus(30)}\n`);

  res.end();
});


server.listen(3000, () => {
  console.log('Сервер запущен на http://localhost:3000/');
});

const greeting1 = require('./greetingCache');
const greeting2 = require('./greetingCache');

greeting1.name = 'Пользователь 2';

console.log('greeting1.name:', greeting1.name);
console.log('greeting2.name:', greeting2.name);

global.name = 'Имя';
const greetGlobal = require('./greeting');
greetGlobal.showGlobalInfo();

