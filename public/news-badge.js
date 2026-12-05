// ─── Haberler linkindeki "YENİ" rozeti ───
// En yeni haberin tarihi, haberler sayfasının bu tarayıcıda en son gördüğü
// tarihten yeniyse rozet çıkar. Firebase yoksa (file:// ya da ağ kapalı)
// rozet hiç görünmez — ana sayfa bundan etkilenmez.
import { ref, query, orderByChild, limitToLast, get }
  from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js';
import { db } from './firebase-init.js';

try {
  const anlik = await get(query(ref(db, 'haberler'), orderByChild('tarih'), limitToLast(1)));
  let enYeni = 0;
  anlik.forEach(c => { enYeni = Math.max(enYeni, c.val().tarih || 0); });
  const gorulen = Number(localStorage.getItem('uz_haber_gorulen') || 0);
  if (enYeni > gorulen) window.dispatchEvent(new CustomEvent('uzayzone:newsbadge'));
} catch (e) {
  console.warn('[haberler] rozet okunamadı', e);
}
