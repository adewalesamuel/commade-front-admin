
export function Header() {
  return (
    <header>
      <nav className="navbar navbar-dark bg-dark sticky-top px-3" style={{ height: 56 }}>
        <div className="d-flex align-items-center">
          <button
            type="button"
            className="btn btn-outline-light me-3 d-md-none"
            onClick={() => null}
            aria-label="Ouvrir ou fermer le menu"
          >
            <i className="bi bi-list"></i>
          </button>
          <span className="navbar-brand mb-0 h1">
            <i className="bi bi-speedometer2 me-2"></i>
            Tableau de bord
          </span>
        </div>
        <span className="navbar-text text-light d-flex align-items-center">
          <i className="bi bi-person-circle fs-5 me-2"></i>
          <span className="d-none d-sm-inline">Administrateur</span>
        </span>
      </nav>
    </header>
  );
}