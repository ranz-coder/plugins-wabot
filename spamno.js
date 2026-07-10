export const run = {
   usage: ['spamtarget', 'spamnum'],
   use: 'nomor | jumlah | pesan',
   category: 'owner',
   async: async (m, { client, text, isPrefix, command }) => {
      let [nomor, quantity, pesan] = text.split('|').map(v => v.trim())
      
      if (!nomor || !quantity || !pesan) {
         return client.reply(m.chat, `🚩 Contoh: *${isPrefix + command} 6285860428901 | 5 | Test Spam*`, m)
      }
      
      // PERBAIKAN: Regex untuk membersihkan nomor dari karakter selain angka
      let target = nomor.replace(/\D/g, '') 
      
      if (target.startsWith('0')) {
         target = '62' + target.slice(1)
      }
      
      let targetJid = target + '@s.whatsapp.net'
      let count = Math.min(parseInt(quantity), 30) // Maks 20 agar aman

      try {
         await client.reply(m.chat, `🚀 Mengirim ${count} pesan ke ${target}...`, m)

         for (let i = 0; i < count; i++) {
            // Jeda 1,5 detik per pesan (Lebih aman untuk STB & Anti-Ban)
            await new Promise(resolve => setTimeout(resolve, 500))
            
            await client.sendMessage(targetJid, { text: pesan })
         }

         client.reply(m.chat, `✅ Selesai spam ke nomor tersebut.`, m)

      } catch (e) {
         console.error(e)
         client.reply(m.chat, `🚩 Gagal! Pastikan nomor valid dan bot terhubung.`, m)
      }
   },
   owner: true,
   group: false
}
