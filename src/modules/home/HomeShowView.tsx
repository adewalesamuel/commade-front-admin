import { FiBarChart2, FiUsers, FiBook } from "react-icons/fi";

export function HomeView() {
  return (
    <>
      <div className="p-4 p-md-5 mb-4 bg-white border rounded-3">
        <h1 className="h2 mb-3">Bienvenue sur votre tableau de bord</h1>
        <p className="lead mb-2">
          Cet espace vous permet de suivre votre activité, de gérer vos créneaux et de
          , le tout depuis une interface simple et claire.
        </p>
        <p className="text-muted mb-0">
          Utilisez le menu à gauche pour naviguer entre les différentes sections.
        </p>
      </div>

      <h2 className="h4 mb-3">Découvrez les sections</h2>
      <div className="row g-3">
        <div className="col-12 col-sm-6 col-xl-3">
            <div className="card h-100">
                <div className="card-body">
                <span className="fs-2 text-primary">
                    <FiBarChart2 />
                </span>
                <h3 className="h5 card-title mt-2">
                    Créneaux
                </h3>
                <p className="card-text text-muted">
                    Suivez vos créneaux et l’évolution de votre activité en un coup d’œil.
                </p>
                </div>
            </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
            <div className="card h-100">
                <div className="card-body">
                <span className="fs-2 text-primary">
                    <FiUsers />
                </span>
                <h3 className="h5 card-title mt-2">
                    Administrateurs
                </h3>
                <p className="card-text text-muted">
                    Consultez, ajoutez et gérez les comptes de votre équipe.
                </p>
                </div>
            </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-3">
            <div className="card h-100">
                <div className="card-body">
                <span className="fs-2 text-primary">
                    <FiBook />
                </span>
                <h3 className="h5 card-title mt-2">
                    Réservvation
                </h3>
                <p className="card-text text-muted">
                    Consultez et gérez les reservations reçus depuis un seul endroit.
                </p>
                </div>
            </div>
        </div>
      </div>
    </>
  );
}