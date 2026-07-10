export const run = {
   usage: ['stag', 'supertag'],
   use: '@tag | jumlah | pesan (opsional)',
   category: 'userinfo',
   async: async (m, { client, text, isPrefix, command }) => {
      // Parsing Input: @tag | quantity | pesan
      let [target, quantity, pesan] = text.split('|').map(v => v.trim())
      
      let mention = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : ''
      
      if (!mention || !quantity) return client.reply(m.chat, `🚩 *Format Salah!*\n\nContoh: *${isPrefix + command} @user | 5 | Woi muncul!*`, m)
      
      let count = Math.min(parseInt(quantity), 20)
      if (isNaN(count) || count <= 0) return client.reply(m.chat, `🚩 Jumlah harus berupa angka (1-20).`, m)

      try {
         let userTag = `@${mention.split('@')[0]}`
         let finalPesan = pesan ? `${userTag} ${pesan}` : `${userTag}`

         // Looping Tag
         for (let i = 0; i < count; i++) {
            await new Promise(resolve => setTimeout(resolve, 500))
            
            await client.sendMessage(m.chat, {
               text: finalPesan,
               mentions: [mention]
            })
         }

         client.reply(m.chat, `✅ Berhasil melakukan Super Tag sebanyak ${count} kali.`, m)

      } catch (e) {
         console.error(e)
         client.reply(m.chat, `🚩 Gagal melakukan Super Tag.`, m)
      }
   },
   owner: true,
   group: true, 
   error: false
}
