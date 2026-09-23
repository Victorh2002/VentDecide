import { TextField } from "@mui/material";

const InputTexto = ({className, value, variant, onChange, label, color, placeholder, type, select, slotProps, style, children}) => {
    return(
        <TextField 
            className={className} 
            value={value} 
            variant={variant} 
            label={label} 
            color={color} 
            placeholder={placeholder} 
            onChange={onChange} 
            type={type} 
            select={select}
            slotProps={slotProps}
            sx={style}
        > 
            {children}
        </TextField>
    );
}

export default InputTexto;