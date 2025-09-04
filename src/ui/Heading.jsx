import styled, {css} from "styled-components";


const Heading = styled.h1`
    font-size: 2.5rem;
    font-weight: 500;
    margin-bottom: 2rem;
    ${(prop) => prop.as == 'h4' && css`
        text-align: center;
        font-weight: 600;
    `}
    ${prop => prop.as == "h3" && css`
        font-size: 1.5rem;
    `}
`;



export default Heading;