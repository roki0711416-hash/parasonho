export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-[#0B4F9C]">
      <div className="h-1.5 w-32 overflow-hidden rounded-full bg-[#F8F9FB]">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-[#FFD98A] via-[#D9A525] to-[#C4842A]" />
      </div>
      <p className="mt-6 text-[10px] font-bold tracking-[0.3em] text-[#D9A525]">PARA SONHO</p>
      <p className="mt-2 text-sm text-[#333333]/60">読み込み中...</p>
    </div>
  );
}
