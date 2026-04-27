type Props = {
  setMood: (value: string) => void;
  setNote: (value: string) => void;
  addMood: () => void;
};

const moods = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😐", label: "Neutral" },
  { emoji: "😡", label: "Angry" },
  { emoji: "😢", label: "Sad" },
];

export default function MoodForm({ setMood, setNote, addMood }: Props) {
  return (
    <div className="w-full">

      <h2 className="font-serif text-[18px] font-normal text-white mb-5">
        How are you feeling <em className="italic text-purple-400">today?</em>
      </h2>

      {/* Emoji Picker */}
      <div className="flex justify-around mb-5">
        {moods.map((m) => (
          <button
            key={m.label}
            onClick={() => setMood(m.label)}
            className="w-[52px] h-[52px] rounded-full bg-white/6 border border-white/10 text-[22px] flex items-center justify-center hover:scale-125 hover:bg-purple-400/15 hover:border-purple-400/35 transition-all duration-150"
          >
            {m.emoji}
          </button>
        ))}
      </div>

      {/* Note Input */}
      <label className="block text-[11px] text-white/40 uppercase tracking-widest mb-1.5">
        Note
      </label>
      <input
        className="w-full bg-white/7 border border-white/15 rounded-[10px] px-3.5 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-purple-400/60 transition-all mb-4"
        placeholder="Add a note…"
        onChange={(e) => setNote(e.target.value)}
      />

      {/* Save Button */}
      <button
        onClick={addMood}
        className="w-full py-3 rounded-full bg-white text-[#0d0b18] text-sm font-medium hover:opacity-90 hover:scale-[1.01] transition-all duration-150"
      >
        Save Mood
      </button>

    </div>
  );
}