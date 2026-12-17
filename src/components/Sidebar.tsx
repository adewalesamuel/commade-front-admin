import { NavLink, useNavigate } from "react-router-dom";
import { FiHome, FiUsers, FiCalendar, FiBookOpen, FiLogOut } from "react-icons/fi";
import { Utils } from "../utils";
import { CONSTS } from "../constants";


export function Sidebar() {
  const navigation = useNavigate();
  const lienClasse = ({ isActive }: { isActive: boolean }): string =>
    "nav-link d-flex align-items-center" + (isActive ? " active" : " link-dark");
  const logout = () => {
    Utils.Auth.removeSessionToken();
    navigation(CONSTS.ROUTES.LOGIN, {replace: true});

  }
  return (
    <>
      <aside className={"sidebar bg-white border-end p-3 open"}>
        <p className="text-muted small mb-2">Navigation</p>

        <nav className="nav nav-pills flex-column gap-1">
          <NavLink to="/" end className={lienClasse}>
            <FiHome className="me-2" />
            Accueil
          </NavLink>

          <NavLink to="/slots" className={lienClasse}>
            <FiCalendar className="me-2" />
            Créneaux
          </NavLink>

          <NavLink to="/bookings" className={lienClasse}>
            <FiBookOpen className="me-2" />
            Réservations
          </NavLink>

          <NavLink to="/admins" className={lienClasse}>
            <FiUsers className="me-2" />
            Administrateurs
          </NavLink>
        </nav>
        <div className="mt-5">
          <span className="d-flex align-itmes-center text-danger"
          role="button" onClick={logout}>
            <FiLogOut className="me-2" />
            <b>Se deconnecter</b>
          </span>
        </div>
      </aside>
    </>
  );
}