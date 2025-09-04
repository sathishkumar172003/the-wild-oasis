import ButtonIcon from "../../ui/ButtonIcon";
import { HiArrowRightOnRectangle } from 'react-icons/hi2';
import { useLogout } from "./useLogout";


const Logout = () => {
    const {logout, isSigningOut} = useLogout();
    
  return (
    <ButtonIcon>
        <HiArrowRightOnRectangle onClick={logout} disabled={isSigningOut}/>
    </ButtonIcon>
  )
}

export default Logout