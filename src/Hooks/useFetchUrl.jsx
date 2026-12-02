import React, { useEffect, useState } from 'react'

const useFetchUrl = (url) => {   
    const[loading, setIsLoading]= useState(false);
    const[error, setError]= useState('');
    const [data, setData]= useState();

    useEffect(() =>{
        setIsLoading(true);
        setError('');  //reset error state

        const controller = new AbortController();
        const fetchApi= async () => {
            try
            {
            const response = await fetch(url , {signal: controller.signal});
            const result = await response.json();
            setData(result);
            }
            catch(ex)
            {
                if(ex.Name !== 'AbortError')
                {
                    setError(ex.message);
                }
            }
            finally
            {
              if(!controller.signal.aborted)  setIsLoading(false);

            }
        }
        fetchApi();
        console.log(data);
        return () => controller.abort();
    },[url])

    return {error, loading, data};
}
export default useFetchUrl;