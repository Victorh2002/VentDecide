import styled from "@emotion/styled";
import { Button } from "@mui/material";

const Botao = ({className, variant, onClick, disableRipple, style, children}) => {
    const BotaoComponent = styled(Button)(style);
    return(
       <BotaoComponent className={className} variant={variant} disableRipple={disableRipple} onClick={onClick}>
            {children}
        </BotaoComponent>
    );
}

export default Botao;