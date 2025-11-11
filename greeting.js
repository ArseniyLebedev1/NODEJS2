
const getGreeting = (name) => {
  const hour = new Date().getHours();

  let timeGreeting;
  if (hour >= 5 && hour < 12) timeGreeting = 'Доброе утро';
  else if (hour >= 12 && hour < 18) timeGreeting = 'Добрый день';
  else timeGreeting = 'Добрый вечер';

  return `${timeGreeting}, ${name}!`;
};

module.exports = { getGreeting };

const currentDate = new Date();
global.date = currentDate;

const showGlobalInfo = () => {
  console.log(`Глобальная дата: ${global.date}`);
  console.log(`Имя: ${global.name}`);
};

module.exports = { showGlobalInfo };

