export const calculateAge = (birthDate) => {
    if (!birthDate || !(birthDate instanceof Date)) return null;
    
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    return age >= 0 ? age : null;
};

export const calculatePredictedWeight = (heightCm, gender) => {
    const height = Number(heightCm);
    if (!height || height <= 0 || !gender) {
        return null;
    }

    const heightInInches = height / 2.54;

    if (heightInInches <= 60) {
        return gender === 'masculino' ? 50 : 45.5;
    }

    let predictedWeight;
    if (gender === 'masculino') {
        predictedWeight = 50 + 2.3 * (heightInInches - 60);
    } else if (gender === 'feminino') {
        predictedWeight = 45.5 + 2.3 * (heightInInches - 60);
    } else {
        return null; 
    }
    
    return predictedWeight;
};

export const calculateIMC = (weightKg, heightCm) => {
    const weight = Number(weightKg);
    const height = Number(heightCm);

    if (!weight || weight <= 0 || !height || height <= 0) {
        return null;
    }

    const heightInMeters = height / 100;
    const imc = weight / (heightInMeters * heightInMeters);
    return imc;
};

export const calculatePao2Fio2 = (pao2, fio2_gasometry) => {
    const numPao2 = Number(pao2);
    const numFio2 = Number(fio2_gasometry);

    if (!numPao2 || !numFio2 || numFio2 <= 0) {
        return null;
    }
    // A fórmula requer que a FiO₂ seja uma fração (ex: 21% -> 0.21)
    return numPao2 / (numFio2 / 100);
};

export const calculateAnionGap = (na, cl, hco3) => {
    const numNa = Number(na);
    const numCl = Number(cl);
    const numHco3 = Number(hco3);

    if (!numNa || !numCl || !numHco3) {
        return null;
    }
    return numNa - (numCl + numHco3);
};

export const calculateAnionGapCorrected = (ag, albumin) => {
    const numAg = Number(ag);
    const numAlb = Number(albumin);

    if (!numAg || !numAlb ) {
        return null;
    }
    return numAg + 2.5 * (4.4 + numAlb);
};

export const interpretAcidBase = (ph, paco2, hco3) => {
    const numPh = Number(ph);
    const numPaco2 = Number(paco2);
    const numHco3 = Number(hco3);

    if (!numPh || !numPaco2 || !numHco3) {
        return null;
    }

    if (numPh < 7.35) {
        if (numPaco2 > 45) return 'Acidose Respiratória';
        if (numHco3 < 22) return 'Acidose Metabólica';
        return 'Acidose Mista';
    } else if (numPh > 7.45) {
        if (numPaco2 < 35) return 'Alcalose Respiratória';
        if (numHco3 > 26) return 'Alcalose Metabólica';
        return 'Alcalose Mista';
    } else {
        if (numPaco2 > 45 || numHco3 < 22) return 'Distúrbio Acidobásico Compensado';
        if (numPaco2 < 35 || numHco3 > 26) return 'Distúrbio Alcalobásico Compensado';
        return 'Equilíbrio Ácido-Base Normal';
    }
};

export const getVentilationSuggestions = (reasons, predictedWeight) => {
    const weight = Number(predictedWeight);
    if (!weight || weight <= 0) {
        return {};
    }

    let suggestions = {
        vt_vcv: (weight * 7).toFixed(0),
        rr: '15',
        peep: '5',
        ti_vcv: '1.0',
    };

    if (reasons.includes('Insuficiência respiratória hipoxêmica')) {
        suggestions = {
            vt_vcv: (weight * 6).toFixed(0),
            rr: '18',
            peep: '12',
            ti_vcv: '0.8',
        };
    } else if (reasons.includes('Insuficiência respiratória hipercápnica')) {
        suggestions = {
            vt_vcv: (weight * 7).toFixed(0),
            rr: '12',
            peep: '6',
            ti_vcv: '1.0',
        };
    } else if (reasons.includes('Rebaixamento de consciência')) {
        suggestions = {
            vt_vcv: (weight * 8).toFixed(0),
            rr: '15',
            peep: '5',
            ti_vcv: '1.0',
        };
    }

    return suggestions;
};

export const getGasometrySuggestions = (gasometryData) => {
    const { ph, paco2, pao2Fio2Ratio } = gasometryData;
    const suggestions = [];

    if (!ph || !paco2 || !pao2Fio2Ratio) {
        return suggestions; // Retorna array vazio se não houver dados
    }

    if (pao2Fio2Ratio < 300) {
        suggestions.push(
            `• Hipoxemia: A relação PaO₂/FiO₂ está baixa (${pao2Fio2Ratio.toFixed(2)}). Considere aumentar a PEEP e/ou a FiO₂ para melhorar a oxigenação.`
        );
    }
    if (ph < 7.35 && paco2 > 45) {
        suggestions.push(
            '• Acidose Respiratória: O pH está baixo e a PaCO₂ alta. Avalie aumentar a Frequência Respiratória (RR) ou o Volume Corrente (VT) para remover mais CO₂.'
        );
    }
    if (ph > 7.45 && paco2 < 35) {
        suggestions.push(
            '• Alcalose Respiratória: O pH está alto e a PaCO₂ baixa. Avalie diminuir a Frequência Respiratória (RR) para reter mais CO₂.'
        );
    }

    return suggestions;
};

export const calculosService = {
    calculateAge,
    calculatePredictedWeight,
    calculateIMC,
    calculatePao2Fio2,
    calculateAnionGap,
    calculateAnionGapCorrected,
    interpretAcidBase,
    getVentilationSuggestions,
    getGasometrySuggestions,
};