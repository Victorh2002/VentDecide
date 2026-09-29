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

    let predictedWeight;
    if (gender === 'masculino') {
        predictedWeight = 50 + 0.91 * (height - 152.4);
    } else if (gender === 'feminino') {
        predictedWeight = 45.5 + 0.91 * (height - 152.4);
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

export const calculateDrivingPressure = (pplato, peep) => {
    const numPplato = Number(pplato);
    const numPeep = Number(peep);

    return numPplato - numPeep;
}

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

export const interpetHipoxemia = (pao2) => {
    const numPao2 = Number(pao2);

    if (!numPao2) {
        return null;
    }

    if (numPao2 >= 80) {
        return 'Normal';
    } else if (numPao2 < 80 && numPao2 >= 60) {
        return 'Hipoxemia leve';
    } else if (numPao2 < 60 && numPao2 >= 40) {
        return 'Hipoxemia moderada';
    } else if (numPao2 < 40) {
        return 'Hipoxemia grave';
    } else {
        return null
    }
};

export const getVentilationSuggestions = (reasons, predictedWeight) => {
    const weight = Number(predictedWeight);
    if (!weight || weight <= 0) {
        return {};
    }

    let suggestions = {
        vt: (weight * 7).toFixed(0),
        rr: '15',
        peep: '5',
        ti: '1.0',
    };

    if (reasons.includes('Insuficiência respiratória hipoxêmica')) {
        suggestions = {
            vt: `${(weight * 4).toFixed(0)} a ${(weight * 8).toFixed(0)}`,
            rr: '16 a 24',
            peep: '5 a 10',
            ti: '0.8 a 1',
        };
    } else if (reasons.includes('Insuficiência respiratória hipercápnica')) {
        suggestions = {
            vt: `${(weight * 6).toFixed(0)} a ${(weight * 8).toFixed(0)}`,
            rr: '10 a 15',
            peep: '5 a 8',
            ti: '0.8 a 1',
        };
    } else if (reasons.includes('Rebaixamento de consciência')) {
        suggestions = {
            vt: `${(weight * 6).toFixed(0)} a ${(weight * 8).toFixed(0)}`,
            rr: '12 a 20',
            peep: '5',
            ti: '0.8 a 1',
        };
    } else if (reasons.includes('Parada cardiorrespiratória')) {
        suggestions = {
            vt: `${(weight * 6).toFixed(0)} a ${(weight * 8).toFixed(0)}`,
            rr: '10',
            peep: '5',
            ti: '1.5 a 2',
        };
    } else if (reasons.includes('Pós-operatório')) {
        suggestions = {
            vt: `${(weight * 6).toFixed(0)} a ${(weight * 8).toFixed(0)}`,
            rr: '12 a 18',
            peep: '5',
            ti: '0.8 a 1',
        };
    } else if (reasons.includes('Trauma')) {
        suggestions = {
            vt: `${(weight * 6).toFixed(0)} a ${(weight * 8).toFixed(0)}`,
            rr: '12 a 20',
            peep: '5 a 10',
            ti: '0.8 a 1',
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
    calculateDrivingPressure,
    interpretAcidBase,
    interpetHipoxemia,
    getVentilationSuggestions,
    getGasometrySuggestions,
};