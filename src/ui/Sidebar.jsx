import styled from "styled-components";
import MainNav from "./MainNav";
import Logo from "./Logo";
// import Uploader from "../../src/data/Uploader"


const StyledSidebar = styled.aside`
    background-color: var(--color-grey-0);
    padding: 3.2rem 2.4rem;
    grid-row: 1 / -1;

    display: flex;
    flex-direction: column;
    gap: 3.2rem;
`


function Sidebar() {
    return (
        <StyledSidebar>
            <Logo />
            <MainNav /> 
            {/* <Uploader /> */}
        </StyledSidebar>
    )
}


export default Sidebar;
