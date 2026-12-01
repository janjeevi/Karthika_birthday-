
function MemorySection() {
  const memories = [
    {
      id: 1,
      image: "/images/photo17.jpg",
      title: "Our Little Trio",
      caption: "Three hearts, one beautiful friendship.",
      label: "Zayra • Kanmani • Moley",
    },
    {
      id: 2,
      image: "/images/photo16.jpg",
      title: "Little Moments",
      caption: "The smallest moments became our favourite memories.",
      label: "Our Crazy Trio 🍒",
    },
    {
      id: 3,
      image: "/images/photo37.jpg",
      title: "Forever Us",
      caption: "Different personalities, one unbreakable friendship.",
      label: "Together, Always 🌻",
    },
  ];

  return (
    <section className="memory-section" id="memories">
      <div className="memory-heading">
        <span className="memory-tag">
          A LITTLE TRIP DOWN MEMORY LANE
        </span>

        <h2>Our Memory Lane 📸</h2>

        <p>
          Three souls, countless memories and a friendship
          that will always be special.
        </p>
      </div>

      <div className="memory-grid">
        {memories.map((memory) => (
          <article className="memory-card" key={memory.id}>
            <div
              className={`memory-photo ${
                memory.id === 2 ? "memory-photo-second" : ""
              }`}
            >
              <img
                src={memory.image}
                alt={memory.title}
                loading="lazy"
              />
            </div>

            <div className="memory-caption">
              <h3>{memory.title}</h3>
              <p>{memory.caption}</p>
              <span>{memory.label}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MemorySection;
