import Image from 'next/image'
import { SCREENS, type ScreenKey } from '@/lib/screens'

/**
 * One screenshot of real software, shown as itself.
 *
 * No drawn browser window or phone bezel around it: a fake chrome frame is the
 * clearest sign of a mock-up, and these are real screens. A thin edge and a
 * shadow are enough to lift it off the page. The phone variant gets the rounded
 * corners a phone screen actually has.
 *
 * `sizes` matters: a desktop screen is served at up to 1600px and a phone at
 * 780px, and without it next/image would send the largest file to every
 * visitor.
 */
export default function ProductShot({
  screen,
  className = '',
  priority = false,
  sizes,
}: {
  screen: ScreenKey
  className?: string
  priority?: boolean
  sizes?: string
}) {
  const s = SCREENS[screen]
  const phone = s.kind === 'phone'
  return (
    <div
      className={`overflow-hidden border border-white/15 bg-white shadow-shot ${
        phone ? 'rounded-[1.75rem]' : 'rounded-xl'
      } ${className}`}
    >
      <Image
        src={s.src}
        width={s.width}
        height={s.height}
        alt={s.alt}
        priority={priority}
        sizes={sizes ?? (phone ? '(min-width: 768px) 280px, 60vw' : '(min-width: 1024px) 900px, 95vw')}
        className="block h-auto w-full"
      />
    </div>
  )
}
