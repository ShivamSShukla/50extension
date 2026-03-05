import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flower2, Heart, Link2, Sparkles } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';

const FLOWERS = [
  { id: 'rose', name: 'Rose', meaning: 'Love & Passion', color: '#ff5e8a', emoji: '🌹' },
  { id: 'peony', name: 'Peony', meaning: 'Romance & Prosperity', color: '#ff8db1', emoji: '🌸' },
  { id: 'daisy', name: 'Daisy', meaning: 'Innocence & New Beginnings', color: '#ffd166', emoji: '🌼' },
  { id: 'lily', name: 'Lily', meaning: 'Purity & Grace', color: '#f6f1e9', emoji: '🪷' },
  { id: 'sunflower', name: 'Sunflower', meaning: 'Loyalty & Warmth', color: '#ffbf3f', emoji: '🌻' },
  { id: 'tulip', name: 'Tulip', meaning: 'Perfect Love', color: '#ff7aa2', emoji: '🌷' },
  { id: 'orchid', name: 'Orchid', meaning: 'Elegance & Rare Beauty', color: '#c89dff', emoji: '💮' },
  { id: 'dahlia', name: 'Dahlia', meaning: 'Inner Strength', color: '#ff8aa0', emoji: '🌺' },
  { id: 'anemone', name: 'Anemone', meaning: 'Protection & Anticipation', color: '#9d7cf8', emoji: '🪻' },
  { id: 'zinnia', name: 'Zinnia', meaning: 'Friendship & Endurance', color: '#ff9f59', emoji: '🏵️' },
];

const VIBE = {
  Romantic: 'from-pink-100 via-rose-50 to-purple-100',
  Friendly: 'from-sky-100 via-lime-50 to-yellow-100',
  Sympathy: 'from-slate-100 via-indigo-50 to-violet-100',
};

const key = 'digital-bouquet-store-v1';

const randomPos = (count) => ({
  x: 50 + Math.sin(count * 1.3) * 26 + Math.random() * 20,
  y: 72 - count * 2.8,
  z: count + 1,
  rotate: -14 + Math.random() * 28,
});

function DraggableFlower({ item, onMove }) {
  const [dragging, setDragging] = useState(false);
  return (
    <motion.div
      drag
      dragMomentum={false}
      onDragStart={() => setDragging(true)}
      onDragEnd={(e, info) => {
        setDragging(false);
        onMove(item.uid, info.offset.x * 0.08, info.offset.y * 0.08);
      }}
      whileHover={{ scale: 1.06 }}
      className="absolute cursor-grab"
      style={{ left: `${item.x}%`, top: `${item.y}%`, zIndex: item.z, rotate: item.rotate }}
    >
      <div className={`grid h-16 w-16 place-items-center rounded-full bg-white/80 text-4xl shadow-md ${dragging ? 'ring-2 ring-pink-300' : ''}`}>
        {item.emoji}
      </div>
    </motion.div>
  );
}

export default function App() {
  const hash = window.location.hash.replace('#gift/', '');
  const [vibe, setVibe] = useState('Romantic');
  const [recipient, setRecipient] = useState('');
  const [message, setMessage] = useState('');
  const [selected, setSelected] = useState([]);
  const [latestMeaning, setLatestMeaning] = useState('Select flowers to reveal their symbolism.');
  const [share, setShare] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      setVibe(parsed.vibe || 'Romantic');
      setRecipient(parsed.recipient || '');
      setMessage(parsed.message || '');
      setSelected(parsed.selected || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify({ vibe, recipient, message, selected }));
  }, [vibe, recipient, message, selected]);

  const giftData = useMemo(() => {
    if (!hash) return null;
    const raw = localStorage.getItem(`gift-${hash}`);
    return raw ? JSON.parse(raw) : null;
  }, [hash]);

  const addFlower = (flower) => {
    const pos = randomPos(selected.length + 1);
    setSelected((prev) => [...prev, { uid: uuidv4(), id: flower.id, emoji: flower.emoji, ...pos }]);
    setLatestMeaning(`${flower.name}: ${flower.meaning}`);
  };

  const sendBouquet = () => {
    const slug = uuidv4().slice(0, 8);
    const payload = {
      recipient,
      message,
      vibe,
      selected,
      meanings: Array.from(new Set(selected.map((s) => FLOWERS.find((f) => f.id === s.id)?.meaning))),
    };
    localStorage.setItem(`gift-${slug}`, JSON.stringify(payload));
    const url = `${window.location.origin}${window.location.pathname}#gift/${slug}`;
    setShare(url);
  };

  const moveFlower = (uid, dx, dy) => {
    setSelected((prev) => prev.map((item) => (item.uid === uid ? { ...item, x: Math.max(8, Math.min(86, item.x + dx)), y: Math.max(18, Math.min(85, item.y + dy)) } : item)));
  };

  if (giftData) {
    return (
      <main className={`min-h-screen bg-gradient-to-br ${VIBE[giftData.vibe]} p-5`}>
        <Card className="mx-auto mt-10 max-w-md p-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-3xl text-rose-500">
            For {giftData.recipient || 'Someone Special'}
          </motion.h1>
          <motion.div initial="hidden" animate="show" className="relative mx-auto mt-8 h-80 w-72 rounded-[2rem] bg-gradient-to-t from-green-100/60 to-white/60">
            <div className="absolute bottom-4 left-1/2 h-16 w-40 -translate-x-1/2 rounded-t-[50%] bg-[#d7b28f]" />
            {giftData.selected.map((f, i) => (
              <motion.div
                key={f.uid}
                initial={{ opacity: 0, scale: 0.2, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: i * 0.1, type: 'spring' }}
                className="absolute text-4xl"
                style={{ left: `${f.x}%`, top: `${f.y}%`, zIndex: f.z, rotate: f.rotate }}
              >
                {f.emoji}
              </motion.div>
            ))}
          </motion.div>
          <p className="mt-6 text-lg italic text-slate-600">“{giftData.message || 'Blooming wishes for you.'}”</p>
          <h2 className="mt-6 font-heading text-xl">Flower Meanings</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {giftData.meanings.map((m) => (
              <li key={m}>• {m}</li>
            ))}
          </ul>
        </Card>
      </main>
    );
  }

  return (
    <main className={`min-h-screen bg-gradient-to-br ${VIBE[vibe]} px-4 py-6`}>
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-[1.1fr_1.4fr]">
        <Card className="p-4">
          <h1 className="font-heading text-3xl text-rose-500">Bloom Digital Bouquet</h1>
          <p className="mt-1 text-sm">Craft a personalized, meaning-rich bouquet.</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {FLOWERS.map((flower) => (
              <button key={flower.id} onClick={() => addFlower(flower)} className="group rounded-2xl border border-white/70 bg-white/70 p-3 text-left transition hover:-translate-y-1 hover:shadow-md">
                <div className="text-3xl">{flower.emoji}</div>
                <div className="mt-1 text-sm font-semibold">{flower.name}</div>
                <div className="text-xs text-slate-500">{flower.meaning}</div>
              </button>
            ))}
          </div>

          <Card className="mt-4 border-dashed p-3">
            <div className="flex items-center gap-2 text-sm"><Sparkles className="h-4 w-4" /> Meaning Spotlight</div>
            <p className="mt-1 text-sm text-slate-600">{latestMeaning}</p>
          </Card>
        </Card>

        <Card className="p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl">Bouquet Builder</h2>
              <div className="relative mt-3 h-[360px] overflow-hidden rounded-[2rem] bg-gradient-to-b from-white/70 to-green-100/40">
                <div className="absolute bottom-5 left-1/2 h-20 w-48 -translate-x-1/2 rounded-t-[55%] border border-[#d4a87e] bg-[#e7c39f]" />
                <AnimatePresence>
                  {selected.map((item) => (
                    <DraggableFlower key={item.uid} item={item} onMove={moveFlower} />
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-2xl">Personalizer</h2>
              <div className="mt-3 space-y-3">
                <Input placeholder="Recipient name" value={recipient} onChange={(e) => setRecipient(e.target.value)} />
                <Textarea placeholder="Secret message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
                <div className="flex gap-2 text-sm">
                  {Object.keys(VIBE).map((opt) => (
                    <Button key={opt} className={vibe === opt ? 'bg-rose-400 text-white' : 'bg-white'} onClick={() => setVibe(opt)}>{opt}</Button>
                  ))}
                </div>
                <Button onClick={sendBouquet} disabled={!selected.length} className="w-full bg-slate-800 text-white">
                  <Link2 className="mr-2 inline h-4 w-4" /> Send Bouquet
                </Button>
                {share && (
                  <Card className="p-3 text-xs">
                    <div className="mb-1 flex items-center gap-2 font-semibold"><Heart className="h-4 w-4 text-rose-400" /> Shareable Gift Link</div>
                    <p className="break-all">{share}</p>
                  </Card>
                )}
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500"><Flower2 className="h-4 w-4" /> Tip: drag flowers to fine-tune the arrangement depth and layering.</div>
        </Card>
      </div>
    </main>
  );
}
