interface SkeletonGridProps {
  count?: number
}

// Cartões "fantasma" que aparecem enquanto os dados carregam.
export function SkeletonGrid({ count = 8 }: SkeletonGridProps) {
  return (
    <>
      <p className="sr-only" role="status">
        Carregando…
      </p>
      <div className="grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <div className="card" key={index}>
            <div className="card__media skeleton" />
            <div className="card__body">
              <div className="skeleton skeleton--line" />
              <div className="skeleton skeleton--line skeleton--short" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
