import { PremiumImage } from '@/components/ui/PremiumImage'
import type { LayoutImage } from '@/lib/pageVisuals'

/** Decorative photo on the right of a dark closing band, fading into the background. Desktop only. */
export function CtaPhoto({ image, fade = 'from-ash via-ash/60' }: { image: LayoutImage; fade?: string }) {
  return (
    <div className="hidden lg:block absolute inset-y-0 right-0 w-[48%] z-0" aria-hidden="true">
      <PremiumImage assets={image.assets} altText="" dominantColor={image.dominantColor || '#2b2a27'} className="w-full h-full" sizes="48vw" />
      <div className={`absolute inset-0 bg-gradient-to-r ${fade} to-transparent`} />
      <span className="absolute top-8 right-8 w-6 h-6 border-t-2 border-r-2 border-ember" />
      <span className="absolute bottom-8 right-8 w-6 h-6 border-b-2 border-r-2 border-ember" />
      {image.label && (
        <span className="absolute bottom-8 right-16 text-[10px] font-medium tracking-[0.14em] uppercase text-white/80">{image.label}</span>
      )}
    </div>
  )
}
