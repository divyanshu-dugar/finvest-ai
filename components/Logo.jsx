import Link from 'next/link';
import { cn } from '@/lib/utils';

// Vector trace of the official logo (public/brand/finvest-ai-logo.png). Inherits text color, so it
// stays crisp at any size and can be recolored; the 3D render lives in public/brand/.
const MARK_VIEWBOX = '282 246 775 775';
const MARK_PATH =
  'M352.5 1009.1C349.2 1007.6 346.2 1003.8 345.2 999.5C344.5 996.8 344.1 893.1 343.9 691C343.7 386.5 343.7 386.5 345.8 375C357.4 311.4 403.5 274.3 488.5 260.2C502.8 257.9 978.8 257.1 984.4 259.4C994.7 263.7 993.8 274.1 979.9 309.5C948.5 389.8 907.1 430.9 847.5 441C837.3 442.7 827.5 442.9 718.5 443.5C650.4 443.8 596.9 444.5 592 445.1C545 450.6 516.5 478 511 523C509.5 535.5 509.7 595.8 511.3 599C514.1 604.6 518.6 604.2 540.7 596.6C553.8 592.1 583.1 584.6 623 575.5C648 569.8 708.5 554.3 711 553C714.1 551.3 717 546.9 717 543.8C717 538.5 714.3 534.4 705.7 526.5C696.6 518.2 694.4 514.7 695.4 510.5C696.7 505.4 698.2 505.3 759 503.9C842.6 502.2 838.3 502.1 841.7 504.6C846.9 508.4 846.9 508.7 846.9 576C847 642.7 847 642.2 842.1 644.6C837.9 646.8 835.7 645.2 812.4 623.7C797.1 609.6 793.6 610.5 767 636.5C714.1 688 711.5 690.3 696.6 697.5C686 702.6 677.5 704.4 656 706C619.7 708.6 603.7 711.1 587.5 716.7C550.7 729.5 529 752.3 520.8 786.8C518.9 794.9 518.7 800.1 517.9 865C517.1 938.6 517 940.1 512 953.3C507.4 965.6 494.2 981.4 481.4 990C474 995 471.9 997.1 469.9 1001.8C466.6 1009.5 467.9 1009.3 407.5 1009.7C377.9 1009.9 353.6 1009.6 352.5 1009.1Z';

export function LogoMark({ className }) {
  return (
    <svg viewBox={MARK_VIEWBOX} aria-hidden="true" className={cn('size-7 shrink-0 text-ink', className)}>
      <path fill="currentColor" fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}

/** Brand lockup. Always links to the marketing home page. */
export default function Logo({ className, onClick }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Finvest AI home"
      className={cn('inline-flex items-center gap-2 rounded-md', className)}
    >
      <LogoMark />
      <span className="font-display text-[17px] font-medium leading-none tracking-[-0.01em] text-ink">
        Finvest <span className="text-muted">AI</span>
      </span>
    </Link>
  );
}
