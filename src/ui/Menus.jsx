/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { createContext, useContext, useState } from "react";
import { HiEllipsisVertical } from "react-icons/hi2";
import styled from "styled-components";
import useOutsideClick from "../hooks/useOutsideClick";

const StyledMenu = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const StyledToggle = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-700);
  }
`;

const StyledList = styled.ul`
  position: fixed;

  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-md);
  border-radius: var(--border-radius-md);

  right: ${(props) => props.position.x}px;
  top: ${(props) => props.position.y}px;

  z-index: 999;
`;

const StyledButton = styled.button`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 1.2rem 2.4rem;
  font-size: 1.4rem;
  transition: all 0.2s;

  display: flex;
  align-items: center;
  gap: 1.6rem;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }
`;


const MenuContext = createContext()

function Menus({children}) {

  const [openId, setOpenId] = useState("")
  const [position, setPosition] = useState("")

  const open = (id) => setOpenId(id)
  const close = setOpenId

  return <MenuContext.Provider value={{openId, open, close, position, setPosition}}>
    {children}
  </MenuContext.Provider>

}


function Menu({children}) {
  
  return <StyledMenu >{children}</StyledMenu>
}


function List({children, id}) {
  const {openId, position} = useContext(MenuContext)

  const ref = useOutsideClick(close)

  if(openId !== id) return null;

  return <StyledList ref={ref} position={{x : position.x, y: position.y}}>
    {children}
  </StyledList>
}

function Toggle({id}) {

  const {openId, open, close, setPosition} = useContext(MenuContext)
  const handleClick = (e) => {
    
    const rect = e.target.closest('button').getBoundingClientRect();
    // set the position for the menu list.. 
    const x = window.innerWidth - rect.width - rect.x
    const y = rect.y + rect.height + 8;
    setPosition({x:x, y:y})

    openId == "" || openId !== id ? open(id) : close("")
  }
  return <StyledToggle onClick={handleClick}> 
  <HiEllipsisVertical />
  </StyledToggle>
}

function Button({children, icon, onClick}) {
  const {close} = useContext(MenuContext)

  function handleClick(){   
    onClick?.()
    close()
  }
  return <StyledButton onClick={handleClick}> 
      {icon}
      <span> {children} </span>
     </StyledButton>
}


Menus.Menu = Menu;
Menus.List = List;
Menus.Toggle = Toggle;
Menus.Button = Button;

export default Menus;