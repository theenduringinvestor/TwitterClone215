import "../styles/Buy.css";

function Buy() {
  return (
    <main className="buy">
      <header className="buy__header">
        <h1>Buy Issues</h1>
        <p>Browse issues of Money Shotz Magazine.</p>
      </header>

      <section className="buy__grid" aria-label="Magazine issues">
        <article className="buy__card">
          <div className="buy__cover">
            <span>Magazine Cover</span>
          </div>

          <div className="buy__details">
            <h2>Money Shotz Magazine</h2>

            <p className="buy__price">Price coming soon</p>

            <button className="buy__button" type="button" disabled>
              Buy Issue
            </button>
          </div>
        </article>
      </section>
    </main>
  );
}

export default Buy;
