import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface MobileScrollTopButtonProps {
  hidden?: boolean;
}

export function MobileScrollTopButton({
  hidden = false,
}: MobileScrollTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (hidden || !visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Kembali ke atas"
      className="fixed bottom-5 right-4 z-30 inline-flex md:hidden h-11 w-11 items-center justify-center rounded-[999px] border border-[#181b22] bg-[#ffffff]/95 text-[#181b22] backdrop-blur-xs hover:bg-[#dff9ff] active:scale-[0.96] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181b22]"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
