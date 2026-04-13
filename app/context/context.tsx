import { createContext } from 'react'

export const BooksContext = createContext('')

export function BooksProvider({  }) {

}

// const ContextProvider = ({ children }) => {

//     const [sample, setSample] =  useState()
//     return(
//         <Context.Provider
//           value={{ sample }}
//         >{children}</Context.Provider>
//     )
// }

// export const ContextState = () => {
//     return useContext(Context)
// }

// export default ContextProvider
export default function Dummy() { return null; }