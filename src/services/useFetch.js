import { useState, useRef,useEffect } from "react";

const baseUrl = process.env.REACT_APP_API_BASE_URL;

export default function useFetch(url) {
  const isMounted=useRef(false);//to keep track when component is mounted,persist between renders
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      isMounted.current=true;
      try {
        const response = await fetch(baseUrl + url);
        if (response.ok) {
          const json = await response.json();
         if(isMounted.current) setData(json);
        } else {
          throw response;
        }
      } catch (e) {
        if(isMounted.current) setError(e);
      } finally {
        if(isMounted.current) setLoading(false);
      }
    }
    init();
    //component unmounted
    return ()=>{
      isMounted.current=false;
    }
  }, [url]);

  return { data, error, loading };
}
