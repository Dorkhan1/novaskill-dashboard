// Прокси между Telegram и Google Apps Script.
// Telegram ждёт ответ 200 OK, а Apps Script отвечает перенаправлением 302,
// из-за чего Telegram повторяет одно и то же сообщение и не присылает новые.
// Эта функция принимает сообщение, передаёт его в Apps Script и сразу отвечает 200.

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(200).send('ok');
    return;
  }

  const gasUrl = process.env.GAS_URL;
  if (!gasUrl) {
    console.error('GAS_URL is not set');
    res.status(200).send('ok');
    return;
  }

  try {
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      redirect: 'manual' // скрипт уже выполнился, перенаправление нам не нужно
    });
  } catch (err) {
    console.error('Forward to Apps Script failed:', err);
  }

  res.status(200).send('ok');
};
