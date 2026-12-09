export function JobzyMock() {
  const columns = [
    ["Applied", "Interview"],
    ["Offer", "Rejected", "Wishlist"],
    ["Archived"],
  ];

  return (
    <div className="jobzy-mock" aria-hidden>
      <div className="jobzy-mock__chrome">
        <span className="jobzy-mock__dot" />
        <span className="jobzy-mock__dot" />
        <span className="jobzy-mock__dot" />
        <span className="jobzy-mock__title">Jobzy</span>
      </div>
      <div className="jobzy-mock__board">
        {columns.map((cards, col) => (
          <div key={col} className="jobzy-mock__column">
            <div className="jobzy-mock__column-title" />
            {cards.map((key) => (
              <div key={key} className="jobzy-mock__card">
                <div className="jobzy-mock__line jobzy-mock__line--wide" />
                <div className="jobzy-mock__line" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}