
function Navigation({ currentPage, onNavigate }) {
  const pages = [
    { id: "home", label: "Home", icon: "🏡" },
    { id: "story", label: "Our Story", icon: "📖" },
    { id: "gallery", label: "Gallery", icon: "📸" },
    { id: "letter", label: "Letter", icon: "💌" },
    { id: "finale", label: "Finale", icon: "🎂" },
  ];

  return (
    <nav className="page-navigation">
      {pages.map((page) => (
        <button
          key={page.id}
          className={currentPage === page.id ? "nav-item active" : "nav-item"}
          onClick={() => onNavigate(page.id)}
        >
          <span>{page.icon}</span>
          <small>{page.label}</small>
        </button>
      ))}
    </nav>
  );
}

export default Navigation;
