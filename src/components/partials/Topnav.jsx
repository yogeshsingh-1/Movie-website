import React, { useEffect, useState, e, useRef } from 'react'
import { Link } from 'react-router-dom'
import axios from "../../utils/axios";
import { useQuery } from "@tanstack/react-query";
import noimage from "./noimage.png"
import _ from "lodash";
// https://image.tmdb.org/t/p/w500
const Topnav = () => {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = _.debounce(() => {
      setDebouncedValue(value);
    }, 500);

    handler();
    return () => {
      handler.cancel();
    };
  }, [value]);

  const { data, isLoading, error } = useQuery({
    queryKey: ['movies', debouncedValue],
    queryFn: async () => {
      if (!debouncedValue.trim()) return { results: [] };
      const res = await axios.get(`search/movie?query=${debouncedValue}`);
      return res.data;
    },
    enabled: debouncedValue.trim().length > 0
  });
  useEffect(() => {
    if (!isLoading && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading]);
  console.log("data", data);
  console.log("error", error)
  console.log("loading", isLoading);
  // if (isLoading) {
  //   return <div role="status" className="duration-300 fixed inset-0 top-32 flex justify-center  backdrop-blur-xs z-50 bg-black bg-opacity-30 ">
  //     <svg aria-hidden="true" className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
  //       <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
  //       <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
  //     </svg>
  //     <span className="sr-only">Loading...</span>
  //   </div>
  // }
  return (
    <div className='w-full h-[10h] relative flex justify-center  items-center py-2 mx-auto'>
      
        <div className='w-[58%] flex items-center justify-center'>
          <i className="ri-search-2-line  text-zinc-400 text-2xl"></i>
        <input ref={inputRef} onChange={(e) => setValue(e.target.value)} type="text" placeholder='Seacrh anything' value={value} className='w-[80%] duration-300  border-none outline-none py-2 px-3 placeholder:text-gray-400 placeholder:text-sm rounded-sm bg-transparent text-zinc-400' />
        {value && <i onClick={() => setValue("")} className="duration-300 ri-close-fill text-zinc-400 text-2xl" ></i>}
        </div>

      <div className='w-[50%]   max-h-[50vh] bg-zinc-700 rounded-md absolute top-[90%] overflow-auto'>
        {data && data.results.map((result, i) => (<Link key={i} className='w-full flex justify-start items-center border-b-2 border-zinc-100 p-3 font-semibold hover:text-black hover:bg-zinc-300 duration-300 '>
          <img className="w-[10vh] h-[10vh] object-cover shadow-md rounded z-50" src={(result.profile_path || result.poster_path) ? `https://image.tmdb.org/t/p/w500/${result.poster_path}||${result.profile_path}` : noimage} alt="" />
          <span className='ml-5 text-[11px] font-medium text-white'>{result.title}</span></Link>))
        }
      </div>
    </div >
  )
}

export default Topnav