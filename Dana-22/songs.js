
const setlist = [
  ["Fever", "LppbWNVq2JU"],
  ["Tropical Therapy", "3kpSAn2uIq4"],
  ["Nasty", "-bX-_JnJIQ0"],
  ["Delusion:All", "TmwCl9wUrC8"],
  ["Save Yourself", "3Fxzu6Jbrww"],
  ["Your Tears Are Mine", "hIBsET0inRU"],
  ["Renegades", "4n5bpeh5NNg"],
  ["Grow Old Die Young", "R98GwDTyKgs"],
  ["Can't Wait", "UPXURZzLGj0"],
  ["Unforgettable", "WX7MHHuoLiM"],
  ["One Way Ticket", "3wwVO-N0hwc"],
  ["20/20", "FPU1KoTvrr8"],
  ["The Way Back", "Y_Zd4UGlEdg"],
  ["Juvenile", "4hZcURyCexU"],
  ["Re:make", "67m9E6uDgxs"],
];

// Each entry accepts a YouTube link or the 11-character video ID.
function videoIdFromLink(value) {
  const raw = value.trim()
  if (/^[\w-]{11}$/.test(raw)) return raw
  try {
    const url = new URL(/^https?:/i.test(raw) ? raw : 'https://' + raw)
    const parts = url.pathname.split('/').filter(Boolean)
    const id = url.hostname === 'youtu.be' ? parts[0] :
      url.searchParams.get('v') || (['embed','shorts','live'].includes(parts[0]) && parts[1])
    if (id && /^[\w-]{11}$/.test(id)) return id
  } catch {}
  return ''
}
for (const song of setlist) {
  const id = videoIdFromLink(song[1])
  if (id) song[1] = id
  else console.warn('Check the YouTube link for', song[0])
}
