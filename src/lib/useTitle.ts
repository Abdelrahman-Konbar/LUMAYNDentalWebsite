import { useEffect } from 'react'

export default function useTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · LUMAYN` : 'LUMAYN Dental Clinic'
  }, [title])
}
