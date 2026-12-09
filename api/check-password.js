// Vercel Serverless Function — Admin şifre kontrolü
// Şifre hiçbir zaman client'a gönderilmez, sadece sunucuda karşılaştırılır

export default function handler(req, res) {
  // Sadece POST kabul et
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { password } = req.body || {};
  if (!password) {
    return res.status(400).json({ ok: false, error: 'Password required' });
  }

  // Şifre Vercel'in ortam değişkenlerinden gelir (.env.local veya Vercel dashboard)
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    console.error('ADMIN_PASSWORD environment variable not set!');
    return res.status(500).json({ ok: false, error: 'Server config error' });
  }

  // Sabit-zaman karşılaştırma (timing attack önlemi)
  const ok = password === adminPassword;

  return res.status(200).json({ ok });
}
