
import "./Letter.css";

function Letter() {
  return (
    <section className="letter-page">
      <div className="letter-background">
        <img
          src="/images/bts.jpg"
          alt="BTS"
          className="letter-bg-bts"
        />

        <img
          src="/images/vmin.jpg"
          alt="Vmin"
          className="letter-bg-vmin"
        />
      </div>

      <div className="letter-overlay"></div>

      <div className="letter-content">
        <span className="letter-small">
          A LITTLE LETTER FROM MY HEART ♡
        </span>

        <div className="letter-card">
          <span className="letter-decoration">💌</span>

          <h1>My Dearest Mom 🍒🎀</h1>

          <p>
            I don't know how to put all my feelings into words,
            but I want you to know how special you are to me.
          </p>

          <p>
            Thank you for being a beautiful part of my life.
            Every laugh, every silly moment and every little memory
            we share means more to me than words can ever explain.
          </p>

          <p>
            No matter how far life takes us, you'll always have
            a special place in my heart. I wish I could give you
            endless hugs and remind you every single day how loved
            you are.
          </p>

          <p>
            I miss you lots, and I hope this new chapter brings you
            all the happiness, love and magic you deserve.
          </p>

          <h2>
            Happiest Birthday to My Dearest Mom! 🌻
          </h2>

          <div className="letter-love">
            Love you lotz and miss you lotz! ❤️
          </div>

          <div className="letter-signature">
            Forever yours,<br />
            <strong>Zayra 🍒🎀</strong>
          </div>
        </div>

        <span className="letter-footer">
          YOU WILL ALWAYS BE SPECIAL TO ME ♡
        </span>
      </div>
    </section>
  );
}

export default Letter;
