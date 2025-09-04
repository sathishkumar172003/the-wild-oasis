/* eslint-disable react/prop-types */
import styled from "styled-components";
import { useUser } from "../features/authentication/useUser";
import Spinner from "./Spinner";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


const FullPage = styled.div`
    height: 100vh;
    width: 100vw;

    display: flex;
    align-items: center;
    justify-content: center;
`


function ProtectedRoute({children}) {
    const navigate = useNavigate();
    // Fetch the user. If no user or not authenticated redirect them to login. 
    const {isLoading, isAuthenticated, user} = useUser();

    useEffect(() => {
        if(!isLoading && !isAuthenticated) navigate('/login');
        console.log(isLoading, isAuthenticated, user)
    }, [isLoading, isAuthenticated, navigate,user]);

    if(isLoading) return <FullPage> 
        <Spinner />
        </FullPage>

    return children;
}
export default ProtectedRoute;