import webpush from 'web-push';
import fs from 'node:fs';
const raw = process.env.PUSH_CONFIG;
if (!raw) { console.log('PUSH_CONFIG não configurado ainda.'); process.exit(0); }
const cfg = JSON.parse(Buffer.from(raw.trim(), 'base64').toString('utf8'));
const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Dublin', hour: '2-digit', hour12: false }).format(new Date()));
if (process.env.MANUAL !== 'true' && hour !== Number(cfg.hour)) { console.log(`Agora são ${hour}h em Dublin; lembrete marcado para ${cfg.hour}h.`); process.exit(0); }
const words = JSON.parse(fs.readFileSync('words.json', 'utf8'));
const day = Math.floor(Date.now() / 86400000);
const w = words[(day * 37) % words.length];
const lines = ['Hora do inglês! 10 minutinhos hoje?', 'Sua revisão do dia está esperando.', 'Mantenha a sequência: uma rodada rápida?', 'Bora praticar? Tem diálogo novo para treinar.'];
const body = `Palavra do dia: ${w.en} = ${w.pt}. ${lines[day % lines.length]}`;
webpush.setVapidDetails('mailto:mtsrikel@gmail.com', cfg.pub, cfg.priv);
await webpush.sendNotification(cfg.sub, JSON.stringify({ title: 'English House', body, url: cfg.url }));
console.log('Enviado:', body);
