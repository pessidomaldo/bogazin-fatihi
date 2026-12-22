// Kilit ekranı: şifreden anahtar türetir, oyun.bin'i açar ve oyunu başlatır. Şifre ya da anahtar hiçbir yere gönderilmez.
(async () => {
  navigator.serviceWorker?.register('sw.js').catch(() => {});
  const TUZ = '927ce03e953be517a6267ae5281a52ad', TUR = +'3000000', AD = 'bogazin-anahtari', $ = q => document.querySelector(q), yaz = t => { $('#kY').textContent = t; };
  const on = h => new Uint8Array(h.match(/../g).map(x => parseInt(x, 16))), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const sakla = v => { try { v ? localStorage.setItem(AD, v) : localStorage.removeItem(AD); } catch { /* gizli sekme */ } }, oku = () => { try { return localStorage.getItem(AD); } catch { return null; } };
  if (!globalThis.crypto?.subtle || !globalThis.DecompressionStream) return yaz('Bu tarayıcı çok eski. Chrome ya da Safari’nin yeni sürümüyle aç.');
  let veri; try { const r = await fetch('oyun.bin', { cache: 'no-cache' }); if (!r.ok) throw 0; veri = new Uint8Array(await r.arrayBuffer()); } catch { return yaz('Oyun indirilemedi. İnternetini denetleyip sayfayı yenile.'); }
  const ac = async ham => { const k = await crypto.subtle.importKey('raw', ham, 'AES-GCM', false, ['decrypt']), a = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: veri.slice(0, 12) }, k, veri.slice(12)); return new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).json(); };
  const turet = async s => crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: on(TUZ), iterations: TUR }, await crypto.subtle.importKey('raw', new TextEncoder().encode(s), 'PBKDF2', false, ['deriveBits']), 256);
  const baslat = p => {
    const kok = new URL('./', location.href.split(/[?#]/)[0]).href, imports = { three: kok + 'lib/three.module.min.js', 'three/addons/': kok + 'lib/addons/' }; for (const [f, t] of Object.entries(p.js)) imports['oyun/' + f] = URL.createObjectURL(new Blob([t], { type: 'text/javascript' }));
    document.body.innerHTML = p.govde; const m = document.createElement('script'); m.type = 'importmap'; m.textContent = JSON.stringify({ imports }); document.head.append(m); const s = document.createElement('script'); s.type = 'module'; s.textContent = "import 'oyun/main.js';"; document.body.append(s);
  };
  const eski = oku(); if (eski && /^[0-9a-f]{64}$/.test(eski)) try { return baslat(await ac(on(eski))); } catch { sakla(null); } // şifre değişmiş
  yaz('Yalnız şifreyi bilenler girebilir.'); $('#kF').hidden = false; $('#kS').focus();
  $('#kF').addEventListener('submit', async e => {
    e.preventDefault(); const s = $('#kS').value.trim(), b = $('#kF button'); if (!/^\d{6}$/.test(s) || b.disabled) return; b.disabled = true; yaz('Şifre denetleniyor…'); await new Promise(r => setTimeout(r, 30));
    try { const ham = await turet(s), p = await ac(ham); sakla(hex(ham)); baslat(p); } catch { yaz('Şifre yanlış. Tekrar dene.'); b.disabled = false; $('#kS').select(); }
  });
})();
