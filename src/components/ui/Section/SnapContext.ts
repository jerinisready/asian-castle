import { createContext, useContext } from 'react'

/** True inside a page whose sections each fill the screen and snap into place (the home page). */
export const SnapContext = createContext(false)

export const useSnap = () => useContext(SnapContext)
