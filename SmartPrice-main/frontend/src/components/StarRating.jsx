export default function StarRating({ rating, max = 5 }) {
  return (
    <span className="star-rating" title={`${rating} / ${max}`}>
      {Array.from({ length: max }).map((_, i) => {
        const fill = Math.min(1, Math.max(0, rating - i));
        return (
          <span key={i}>
            <svg width="12" height="12" viewBox="0 0 24 24">
              <defs>
                <linearGradient id={`sg-${i}`}>
                  <stop offset={`${fill * 100}%`} stopColor="#f5c842" />
                  <stop offset={`${fill * 100}%`} stopColor="#2a2a3d" />
                </linearGradient>
              </defs>
              <polygon
                points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                fill={`url(#sg-${i})`}
              />
            </svg>
          </span>
        );
      })}
      <span className="rating-num">{rating}</span>
    </span>
  );
}