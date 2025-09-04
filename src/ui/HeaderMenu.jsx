import styled from "styled-components"
import Logout from "../features/authentication/Logout";
import ButtonIcon from "./ButtonIcon";
import { HiOutlineUser } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";



const StyledHeaderMenuList = styled.ul`
    display: flex;
    gap: 0.5rem;
`;



function HeaderMenu() {
    const navigate = useNavigate();

  return (
    <StyledHeaderMenuList>
        <li>
            <ButtonIcon>
                <HiOutlineUser onClick={() => navigate('/account') } />
            </ButtonIcon>
        </li>
        <li>
            <DarkModeToggle />
        </li>
        <li>
            <Logout />
        </li>
    </StyledHeaderMenuList>
  )
}

export default HeaderMenu