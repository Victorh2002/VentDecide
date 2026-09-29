import { TextField } from "@mui/material";

const InputTexto = ({className, error, helperText, value, variant, onChange, label, color, placeholder, type, select, slotProps, style, multiline, children}) => {
    return(
        <TextField 
            error={error}
            helperText={helperText}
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
            multiline={multiline}
            sx={style}
        > 
            {children}
        </TextField>
    );
}

export default InputTexto;