// Проверка сервера комнат на этом компьютере: node test.cjs
const { spawn } = require('node:child_process');
const { WebSocket } = require('ws');
const PORT = 10555, wait = ms => new Promise(r => setTimeout(r, ms));
let bad = 0;
const ok = (name, v) => { if (!v) bad++; console.log(v ? 'ok  ' : 'НЕТ ', name); };
const run = () => { const p = spawn(process.execPath, [__dirname + '/server.cjs'], { env: { ...process.env, PORT, HOST: '127.0.0.1' } }); return new Promise(r => p.stdout.once('data', () => r(p))); };
function client(hello) {
  return new Promise(done => {
    const ws = new WebSocket('ws://127.0.0.1:' + PORT), log = [];
    ws.on('open', () => ws.send(typeof hello === 'string' ? hello : JSON.stringify(hello)));
    ws.on('message', d => { log.push(JSON.parse(d)); if (log.length === 1) done(c); }); ws.on('close', () => { c.closed = true; done(c); }); ws.on('error', () => done(c));
    const c = { ws, log, closed: false, send: m => ws.send(JSON.stringify(m)), last: () => log.at(-1) };
  });
}
(async () => {
  let p = await run();
  const h = await client({ hi: 2, do: 'create' }), { room, key } = h.log[0];
  ok('код из четырёх знаков', /^[A-Z2-9]{4}$/.test(room));
  const a = await client({ hi: 2, do: 'join', room: room.toLowerCase(), who: 'aaa' }), b = await client({ hi: 2, do: 'join', room, who: 'bbb' }), c = await client({ hi: 2, do: 'join', room, who: 'ccc' });
  ok('трое вошли', a.log[0].id === 1 && b.log[0].id === 2 && c.log[0].id === 3); await wait(50);
  ok('хозяин узнал о каждом', h.log.filter(m => m.came).length === 3);
  ok('пятому отказ', (await client({ hi: 2, do: 'join', room, who: 'ddd' })).log[0]?.no === 'full');
  ok('неверный код', (await client({ hi: 2, do: 'join', room: 'ZZZZ' })).log[0]?.no === 'nobody');
  ok('старая версия', (await client({ hi: 1, do: 'join', room })).log[0]?.no === 'old');
  ok('мусор отключается', (await client('{{{')).closed);
  a.send({ d: 'всем' }); b.send({ d: 'хозяину', to: 0 }); h.send({ d: 'третьему', to: 3 }); await wait(60);
  ok('сообщение всем, кроме себя', h.log.some(m => m.f === 1) && b.last().d === 'всем' && !a.log.some(m => m.f === 1));
  ok('адресное сообщение', h.last().d === 'хозяину' && c.last().d === 'третьему' && !a.log.some(m => m.d === 'хозяину'));
  const a2 = await client({ hi: 2, do: 'join', room, who: 'aaa' }); await wait(50);
  ok('тот же игрок вернулся на своё место', a2.log[0].id === 1 && a.closed);
  h.ws.terminate(); await wait(60); ok('гости узнали об обрыве хозяина', b.last().away === 1);
  const h2 = await client({ hi: 2, do: 'create', room, key }); await wait(60);
  ok('хозяин вернулся в ту же комнату', h2.log[0].room === room && h2.log[0].guests.length === 3 && b.last().back === 1);
  ok('чужой ключ не забирает комнату', (await client({ hi: 2, do: 'create', room, key: 'x'.repeat(32) })).log[0].room !== room);
  p.kill(); await wait(200); p = await run(); // перезапуск сервера
  const h3 = await client({ hi: 2, do: 'create', room, key }), b3 = await client({ hi: 2, do: 'join', room, who: 'bbb' });
  ok('комната восстановлена после перезапуска', h3.log[0].room === room && b3.log[0].id === 1);
  h3.send({ bye: 1 }); await wait(80); ok('хозяин закрыл игру', b3.last().end === 1);
  for (let k = 0; k < 31; k++) await client({ hi: 2, do: 'join', room: 'QQQQ' });
  ok('перебор кодов тормозится', (await client({ hi: 2, do: 'join', room: 'QQQQ' })).log[0]?.no === 'slow');
  const r = await fetch(`http://127.0.0.1:${PORT}/health`); ok('проверка живости', (await r.json()).ok === 1);
  ok('за пределы папки не выйти', [403, 404, 400].includes((await fetch(`http://127.0.0.1:${PORT}/..%2fserver.cjs`)).status));
  p.kill(); console.log(bad ? `Ошибок: ${bad}` : 'Всё работает'); process.exit(bad ? 1 : 0);
})();
