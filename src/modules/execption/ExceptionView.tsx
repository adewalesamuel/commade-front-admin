import { Link, useRouteError } from "react-router-dom";
import { MainLayout } from "../../layouts/MainLayout";
import { Utils } from "../../utils";
import { Components } from "../../components";

export function ExceptionView() {
    const {__} = Utils.String;
    const routeError = useRouteError() as Error;
    const errorMessages = [
        __('Une erreur inattendue est survenue.'),
        `${routeError.name}: ${routeError.message}`
    ];

    return (
        <MainLayout>
            <h4 className="fw-bold mb-20">{__('Erreur inattendu')}</h4>
            <Components.ErrorMessages>
                {errorMessages}
            </Components.ErrorMessages>
            <div>
                <Link to={'/'} className="btn btn-sm btn-info rounded-3">
                    {__('Retour au tableau de bord')}
                </Link>
            </div>
        </MainLayout>
    )
}