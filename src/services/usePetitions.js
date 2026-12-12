import { useEffect, useState } from 'react'
import { listPetitions } from './petitionService.js'
export function usePetitions() {
  const [list, setList] = useState([])
  useEffect(() => {
    let on = true
    const load = () => listPetitions().then(l => on && setList(l))
    load()
    window.addEventListener('pms:change', load); window.addEventListener('storage', load)
    return () => { on = false; window.removeEventListener('pms:change', load); window.removeEventListener('storage', load) }
  }, [])
  return list
}
