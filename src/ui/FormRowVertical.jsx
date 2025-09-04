/* eslint-disable react/prop-types */
import styled from "styled-components";

const FormRow = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    &:not(:last-child) {
        margin-bottom: 2rem;
    }
`;


const Label = styled.label`
    font-size: 1.5rem;
`;


const FormRowVertical = ({children, label}) => {
    return <FormRow>
        {
            label && <Label> {label}</Label>
        }
        {children}
    </FormRow>
}

export default FormRowVertical;