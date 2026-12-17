import { Link } from "react-router-dom";
import { MainLayout } from "../../layouts/MainLayout";
import { Utils } from "../../utils";

export function NotFoundView() {
    const {__} = Utils.String;
    return (
        <MainLayout>
            <h4 className="fw-bold mb-20">{__('Page non trouvée')}</h4>
            <div>
                <Link to={'/'} className="btn btn-sm btn-info rounded-3">{__('Retour au tableau de bord')}</Link>
            </div>
        </MainLayout>
    )
}