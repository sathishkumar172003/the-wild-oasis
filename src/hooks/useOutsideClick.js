import { useEffect, useRef } from "react";

function useOutsideClick(handler, isCapturing = true) {

    const ref = useRef(null)
    
    useEffect(function() {
        const handleClick = (e) => {
            if( ref.current && !ref.current.contains(e.target)) {
                handler();
            }
          
        }
        document.addEventListener('click', handleClick, isCapturing);
        () => document.removeEventListener('click', handleClick)
    },[handler, isCapturing])

    return ref;
}


export default useOutsideClick