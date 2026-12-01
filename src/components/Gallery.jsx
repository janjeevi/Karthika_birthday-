
import { useState } from "react";

const photos = [
  { id: 1, title: "Our Birthday Beauty", caption: "A graceful smile and a beautiful soul 🎀" },
  { id: 2, title: "Just the Two of Us", caption: "Two smiles, a thousand memories 💗" },
  { id: 3, title: "Bestie Selfie", caption: "A little moment with my favourite person 🍒" },
  { id: 4, title: "Our Little Trio", caption: "Three hearts, one beautiful friendship 👭" },
  { id: 5, title: "College Memories", caption: "The moments that made college special 🤎" },
  { id: 6, title: "Silly Selfie", caption: "Just being our goofy selves 😂" },
  { id: 7, title: "Sweet Memories", caption: "A friendship full of smiles 💕" },
  { id: 8, title: "A Little Togetherness", caption: "Two friends, one lovely bond 🌷" },
  { id: 9, title: "Forever Close", caption: "Some moments deserve to stay forever ✨" },
  { id: 10, title: "Pretty Little Moments", caption: "A beautiful face with a beautiful heart 🌻" },
  { id: 11, title: "A Warm Hug", caption: "A little love for a furry friend 🐾" },
  { id: 12, title: "Puppy Love", caption: "Too much cuteness in one picture 🐶" },
  { id: 13, title: "Together We Shine", caption: "Two besties making memories 💗" },
  { id: 14, title: "Mirror Memories", caption: "A simple click, a special memory 🖤" },
  { id: 15, title: "My Pretty Girl", caption: "Elegance in every little detail 🌸" },
  { id: 16, title: "Our Gang", caption: "Good friends and unforgettable days 👭" },
  { id: 17, title: "Three Little Queens", caption: "Different personalities, one bond 👑" },
  { id: 18, title: "A Beautiful Family", caption: "A little world filled with love 🧸" },
  { id: 19, title: "Sweet Friendship", caption: "A friendship that feels like home 💕" },
  { id: 20, title: "Lovely Couple", caption: "A little love story made of smiles 💗" },
  { id: 21, title: "Forever Together", caption: "Two hearts, one beautiful story 💞" },
  { id: 22, title: "Sunshine Girl", caption: "A smile that brightens the day 🌻" },
  { id: 23, title: "Golden Moments", caption: "Collecting little pieces of happiness ☀️" },
  { id: 24, title: "Radha Krishna", caption: "A love written in eternity 🦚" },
  { id: 25, title: "My Sunshine", caption: "A little corner of happiness 💜" },
  { id: 26, title: "My Favourite Star", caption: "A smile that makes my day ✨" },
  { id: 27, title: "Lovely Couple", caption: "A sweet little world of two 💕" },
  { id: 28, title: "A Dreamy Moment", caption: "A little imagination filled with love 💗" },
  { id: 29, title: "Beautiful Memories", caption: "Confidence looks beautiful on her 🤎" },
  { id: 30, title: "Little Sunshine", caption: "Blooming in her own beautiful way 🌷" },
  { id: 31, title: "Lovely Couple", caption: "Together is a beautiful place to be 💞" },
  { id: 32, title: "A Sweet Love Story", caption: "Two hearts, endless affection 💗" },
  { id: 33, title: "Traditional Beauty", caption: "A little elegance, a lot of charm 🌸" },
  { id: 34, title: "A Dreamy Girl", caption: "Beautiful in her own little world ✨" },
  { id: 35, title: "A Romantic Moment", caption: "Holding hands, holding hearts 💕" },
  { id: 36, title: "Pretty in Red", caption: "A little confidence and lots of charm ❤️" },
  { id: 37, title: "Our Favourite Three", caption: "Three souls, countless memories 👭" },
  { id: 38, title: "Bestie Selfie", caption: "A close-up of our favourite memories 🍒" },
  { id: 39, title: "Lovely Little Moment", caption: "A picture full of warmth and smiles 🌷" },
  { id: 40, title: "Forever Friends", caption: "No matter what, it's always us 🤎" },
];

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedPhoto =
    selectedIndex === null ? null : photos[selectedIndex];

  const showPrevious = () => {
    setSelectedIndex((current) =>
      (current - 1 + photos.length) % photos.length
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      (current + 1) % photos.length
    );
  };

  return (
    <section className="gallery-page">

      <header className="gallery-heading">
        <span>OUR LITTLE WORLD 📷</span>
        <h1>Our Little Gallery</h1>
        <p>
          Every picture has its own little story.
          Every memory has a special place in our hearts.
        </p>
      </header>

      <div className="gallery-grid">
        {photos.map((photo) => (
          <article
            className="gallery-card"
            key={photo.id}
            onClick={() => setSelectedIndex(photo.id - 1)}
          >
            <div className="gallery-photo">
              <img
                src={`/images/photo${photo.id}.jpg`}
                alt={photo.title}
                loading="lazy"
              />
            </div>

            <div className="gallery-caption">
              <h3>{photo.title}</h3>
              <p>{photo.caption}</p>
            </div>
          </article>
        ))}
      </div>

      {selectedPhoto && (
        <div
          className="photo-preview"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="preview-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="preview-close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close preview"
            >
              ×
            </button>

            <span className="preview-count">
              {String(selectedPhoto.id).padStart(2, "0")} / 40
            </span>

            <img
              className="preview-image"
              src={`/images/photo${selectedPhoto.id}.jpg`}
              alt={selectedPhoto.title}
            />

            <h2>{selectedPhoto.title}</h2>
            <p>{selectedPhoto.caption}</p>

            <div className="preview-navigation">
              <button onClick={showPrevious}>
                ← Previous
              </button>

              <button onClick={showNext}>
                Next →
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default Gallery;
