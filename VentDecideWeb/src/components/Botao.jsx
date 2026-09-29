import { Button } from "@mui/material";

const Botao = ({className, variant, onClick, disableRipple, style, children}) => {
    return(
       <Button className={className} variant={variant} disableRipple={disableRipple} onClick={onClick} sx={style}>
            {children}
        </Button>
    );
}

export default Botao;