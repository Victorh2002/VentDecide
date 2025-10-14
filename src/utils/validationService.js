const validateStep1 = (caso) => {
    if (!caso.caseName || !caso.patientIdentifier || !caso.birthDate || !caso.gender || !caso.height || !caso.principalDiagnosis) {
        return { isValid: false, message: "Por favor, preencha todos os campos de identificação antes de prosseguir." };
    }
    return { isValid: true };
};

const validateStep2 = (caso) => {
    if (caso.intubationReasons.length === 0 && !caso.otherIntubationReason) {
        return { isValid: false, message: "Por favor, selecione ao menos um motivo para a intubação." };
    }
    return { isValid: true };
};

const validateStep3 = (caso) => {
    if (!caso.ph || !caso.paco2 || !caso.pao2 || !caso.hco3 || !caso.fio2_gasometry || !caso.be || !caso.sao2) {
        return { isValid: false, message: "Por favor, preencha todos os campos da gasometria para pode realizar o calculo." };
    }
    return { isValid: true };
};

const validateStep4 = (caso) => {
    if (caso.acidBaseStatus === 'Acidose Metabólica' && (!caso.na || !caso.cl || !caso.albumin)) {
         return { isValid: false, message: "Para Acidose Metabólica, os campos Sódio (Na⁺), Cloro (Cl⁻) e Albumina também são necessários." };
    }
    return { isValid: true };
};

export const validateStepFinal = (caso) => {
    if (caso.ventilationMode === '' || !caso.rr || !caso.peep || !caso.fio2_ventilation || caso.trigger === '') {
        return { isValid: false, message: "Por favor, preencha todos os parâmetros ventilatórios gerais (Modo, RR, PEEP, FiO₂ e Trigger)." };
    }

    switch (caso.ventilationMode) {
        case "vcv":
            if (!caso.vt_vcv || !caso.flow_vcv || !caso.ti_vcv ) {
                return { isValid: false, message: "Por favor, preencha todos os parâmetros ventilatórios referentes ao VCV." };
            }
            return { isValid: true };
        case "pcv":
            if (!caso.pip_pcv || !caso.ti_pcv ) {
                return { isValid: false, message: "Por favor, preencha todos os parâmetros ventilatórios referentes ao PCV." };
            }
            return { isValid: true };
        case "psv":
            if (!caso.ps_psv || !caso.peep_psv ) {
                return { isValid: false, message: "Por favor, preencha todos os parâmetros ventilatórios referentes ao PSV." };
            }
            return { isValid: true };
        default:
            return { isValid: true };
    }
};

export const validateStep = (passo, caso) => {
    switch (passo) {
        case 1:
            return validateStep1(caso);
        case 2:
            return validateStep2(caso);
        case 3:
            return validateStep3(caso);
        case 4:
            return validateStep4(caso);
        default:
            return { isValid: true };
    }
};