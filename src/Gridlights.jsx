import { useState,useEffect,useRef } from 'react'
const Gridlights = () => {
    let [range,setRange]=useState(0)
    let [arr,setArr]=useState(Array(range).fill("white"))
    let [store,setStore]=useState([])
    const isAnimating = useRef(false)
    
    async function wait(){
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    useEffect(()=>{
      function count(){
        let c=0;
        for(let i=0;i<arr.length;i++){
          if(arr[i]=='green')
            c++;
        }
        return c;
      }
      if(count()==range && range > 0 && store.length > 0 && !isAnimating.current){
        isAnimating.current = true;
        async function something(){
          // Create a copy of store to use, so we don't depend on store changing
          const storeCopy = [...store];
          for(const i of storeCopy){
            await wait();
            setArr((prev)=>prev.map((box,ind)=>ind==i?'white':box))
          }
          setStore([])
          isAnimating.current = false;
        }
        something();
      }
    },[arr, range, store])
    
    function colorChange(i){
      setArr(arr.map((box,index)=>index==i?"green":box))
      setStore((prev)=>{
        return [i,...prev]
      })
    }
    
    function rangeChange(e){
      setRange(+e.target.value)
    }
    
    useEffect(()=>{
      setArr(Array(range).fill("white"))
      setStore([])
    },[range])
    
  return (
    <div className='min-h-screen bg-gray-100 flex items-center justify-center p-6'>
      <div className='w-full max-w-3xl'>
        <div className='bg-white rounded-lg shadow-lg p-6'>
          <h1 className='text-2xl font-bold text-gray-800 mb-4 text-center'>Grid Lights</h1>
          
          <div className='mb-6'>
            <div className='flex items-center justify-between mb-2'>
              <label className='text-gray-700 font-medium'>Grid Size: </label>
              <span className='bg-blue-500 text-white px-3 py-1 rounded font-semibold'>
                {range}
              </span>
            </div>
            <input 
              type='range' 
              min='0' 
              max='100' 
              value={range} 
              onChange={(e)=>rangeChange(e)} 
              className='w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer'
            />
          </div>

          <div className='grid grid-cols-10 gap-2 justify-center p-4 bg-gray-50 rounded-lg'>
            {
              arr.map((box,i)=>{
                const isGreen = arr[i] === 'green';
                // Find the click order: store is in reverse order (most recent first)
                // So we need to reverse it to get the actual order
                const clickOrder = isGreen ? store.length - store.indexOf(i) : null;
                return (
                  <div 
                    key={i}
                    className={`w-12 h-12 rounded cursor-pointer transition-all duration-200 flex items-center justify-center ${
                      isGreen 
                        ? 'bg-green-500 shadow-md text-white font-bold' 
                        : 'bg-white border-2 border-gray-300 hover:border-gray-400'
                    }`}
                    onClick={()=>colorChange(i)}
                    style={isGreen ? {} : {backgroundColor: arr[i]}}
                  >
                    {clickOrder && <span className='text-sm'>{clickOrder}</span>}
                  </div>
                )
              })
            }
            {arr.length === 0 && (
              <p className='text-gray-400 col-span-10 text-center'>Adjust the slider to create your grid</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Gridlights
