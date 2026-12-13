import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';

/** Clubhouse header with the interactive "Try the Look" viewer filling the rest of the screen. */
export function ProductLookPage() {
  return (
    <div className="h-[100svh] min-h-[640px] flex flex-col bg-white text-neutral-900">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 min-h-0">
        <iframe
          src="/runway.html?v=clubhouse-9"
          title="Try the Look"
          className="block w-full h-full border-0"
        />
      </main>
    </div>
  );
}
