import { Button } from "@mui/material";

const Botao = ({className, variant, onClick, onMouseDown, onMouseUp, disableRipple, style, children}) => {
    return(
       <Button className={className} variant={variant} disableRipple={disableRipple} onMouseDown={onMouseDown} onMouseUp={onMouseUp} onClick={onClick} sx={style}>
            {children}
        </Button>
    );
}

export default Botao;