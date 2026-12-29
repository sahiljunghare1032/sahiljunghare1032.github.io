import { useEffect, useRef, useState } from 'react'
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'
import { Picture } from './ui.jsx'

export default function Gallery({ images }) {
  const box = useRef(null)
  const [i, setI] = useState(0)
  const move = (d) => setI((n) => (n + d + images.length) % images.length)
  useEffect(() => {
    const el = box.current
    const key = (e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }
    el.addEventListener('keydown', key)
    return () => el.removeEventListener('keydown', key)
  }, [images.length])
  const btn = 'grid size-12 place-items-center rounded border border-[#4a534d] bg-[#101211] text-white hover:border-lime'
  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
        {images.map(([name, caption], n) => (
          <li key={name}><button className="block w-full text-left" onClick={() => { setI(n); box.current.showModal() }}>
            <span className="block aspect-4/3 overflow-hidden rounded border border-line bg-panel"><Picture name={name} alt="" className="h-full w-full object-cover" /></span>
            <span className="mt-2 block text-[15px] leading-snug text-soft">{caption}</span></button></li>
        ))}
      </ul>
      <dialog ref={box} aria-label="Project photographs" onClick={(e) => e.target === box.current && box.current.close()} className="m-auto w-[min(1100px,94vw)] max-w-none bg-transparent text-white backdrop:bg-black/90">
        <Picture name={images[i][0]} alt={images[i][1]} className="mx-auto max-h-[72vh] w-auto max-w-full rounded object-contain" />
        <div className="mt-4 flex items-center gap-3">
          <p className="mr-auto" aria-live="polite">{images[i][1]} <span className="font-mono text-sm">({i + 1} of {images.length})</span></p>
          <button className={btn} onClick={() => move(-1)} aria-label="Previous photograph"><LuChevronLeft /></button>
          <button className={btn} onClick={() => move(1)} aria-label="Next photograph"><LuChevronRight /></button>
          <button className={btn} onClick={() => box.current.close()} aria-label="Close"><LuX /></button>
        </div>
      </dialog>
    </>
  )
}
