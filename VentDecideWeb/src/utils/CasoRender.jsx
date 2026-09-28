import { useLoaderData, Navigate } from "react-router";
import { useContext } from "react";
import { CasoContext } from "../contexts/CasoContext";

import { FormIndentificacao } from "../screens/forms/FormIndentificacao";
import { FormMotivosIntubacao } from "../screens/forms/FormMotivosIntubação";
import { FormGasometria } from "../screens/forms/FormGasometria";
import { FormAnionGap } from "../screens/forms/FormAnionGap";
import { FormParametrosVentilador } from "../screens/forms/FormParametrosVentilador";

export const CasoRender = ({}) => {
    let data = useLoaderData();

    const {casoAtual} = useContext(CasoContext);

    switch (data.passo) {
        case '1':
            return <FormIndentificacao />
        case '2':
            return <FormMotivosIntubacao />
        case '3':
            return <FormGasometria />
        case '4':
            return <FormAnionGap />
        case '5':
            return <FormParametrosVentilador />
        default:
            break;
    }
}