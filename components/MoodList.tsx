type Mood = {
  mood: string;
  note: string;
};

type Props = {
  moods: Mood[];
};

export default function MoodList({ moods }: Props) {
  return (
    <table className="w-full border-collapse">

      <thead>
        <tr className="border-b border-white/10">
          <th className="pb-3 px-3 text-left text-[11px] text-white/35 uppercase tracking-widest font-normal">
            Mood
          </th>
          <th className="pb-3 px-3 text-left text-[11px] text-white/35 uppercase tracking-widest font-normal">
            Note
          </th>
        </tr>
      </thead>

      <tbody>
        {moods.length === 0 ? (
          <tr>
            <td colSpan={2} className="text-center py-6 text-[13px] text-white/25">
              No moods yet
            </td>
          </tr>
        ) : (
          moods.map((m, i) => (
            <tr key={i} className="border-b border-white/6 last:border-none hover:bg-white/3 transition-colors">
              <td className="py-3 px-3">
                <div className="flex items-center gap-2">
                  <div className="w-[7px] h-[7px] rounded-full bg-purple-400/60 shrink-0" />
                  <span className="text-sm font-medium text-white">{m.mood}</span>
                </div>
              </td>
              <td className="py-3 px-3 text-sm text-white/40">{m.note}</td>
            </tr>
          ))
        )}
      </tbody>

    </table>
  );
}