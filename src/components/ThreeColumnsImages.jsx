import { BlossomCarousel } from './BlossomCarousel'
import { ImageCredits } from './ImageCredits'

export function ThreeColumnsImages({ images, className = 'mt-5', revealOnMobile = false }) {
  return (
    <div className={className}>
      <div className="-mx-4 block md:hidden" data-lenis-prevent="true">
        <BlossomCarousel className="scroll-pl-4 pl-4 *:mr-4 *:w-[80%] *:shrink-0 *:snap-start">
          {images.map((item, i) => (
            <div
              key={item.src}
              className={`relative ${revealOnMobile ? 'reveal-image' : ''}`.trim()}
              data-scroll={revealOnMobile ? 'true' : undefined}
              data-scroll-offset={revealOnMobile ? '40%' : undefined}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                width={item.width}
                height={item.height}
                decoding="async"
                className="w-full object-cover"
                style={revealOnMobile ? { '--i': i } : undefined}
              />
              {item.credits && <ImageCredits text={item.credits} offset="5%" />}
            </div>
          ))}
        </BlossomCarousel>
      </div>

      <div className="grid-default hidden md:grid">
        {images.map((item, i) => (
          <div
            key={item.src}
            className="reveal-image relative col-span-4"
            data-scroll="true"
            data-scroll-offset="40%"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              width={item.width}
              height={item.height}
              decoding="async"
              className="w-full object-cover"
              style={{ '--i': i }}
            />
            {item.credits && <ImageCredits text={item.credits} offset="5%" />}
          </div>
        ))}
      </div>
    </div>
  )
}
