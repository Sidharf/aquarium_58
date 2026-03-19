import dynamic from "next/dynamic";

const AquariumClient = dynamic(() => import("@/components/AquariumClient"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[100dvh] w-full items-center justify-center bg-[#F7F9FB] text-[#1F2933]">
      Loading aquarium…
    </div>
  ),
});

export default function Screen1Page() {
  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-[#F7F9FB]">
      <AquariumClient />
      <p className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 text-center text-xs text-[#6B7280]">
        Toggle the filter cap (top-left) · Click the blue fish
      </p>
    </main>
  );
}
