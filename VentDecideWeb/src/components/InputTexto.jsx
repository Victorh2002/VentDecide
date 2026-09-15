import styled from "@emotion/styled";
import { spacing } from '@mui/system';
import { TextField } from "@mui/material";

const InputTexto = ({className, value, variant, onChange, label, color, placeholder, style}) => {
    return(
       <TextField className={className} value={value} variant={variant} label={label} color={color} placeholder={placeholder} onChange={onChange} sx={style} />
    );
}

export default InputTexto;