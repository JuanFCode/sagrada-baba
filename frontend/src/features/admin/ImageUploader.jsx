import { useRef, useState } from 'react'
import { imageUrl } from '../../lib/format'
import { uploadImage } from '../store/store.api'

// Sube varias fotos en serie y devuelve sus URLs (el servidor las optimiza a WebP).
async function uploadAll(files) {
  const urls = []
  for (const file of files) urls.push(await uploadImage(file))
  return urls
}

function useUpload(onUploaded) {
  const inputRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function handleFiles(fileList) {
    const files = [...fileList]
    if (files.length === 0) return
    setError('')
    setUploading(true)
    try {
      onUploaded(await uploadAll(files))
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return { inputRef, uploading, error, handleFiles }
}

const dropZone =
  'flex flex-col items-center justify-center gap-1 border border-dashed border-paper/30 bg-void text-center font-mono text-[11px] text-bruma hover:border-glow hover:text-paper cursor-pointer transition-colors'

// Una sola imagen (portada de producto, categoría o banner).
export function ImageUploader({ label, value, onChange, aspect = 'aspect-square' }) {
  const { inputRef, uploading, error, handleFiles } = useUpload(([url]) => onChange(url))

  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-xs text-bruma tracking-wide uppercase">{label}</span>
      <div className={`relative ${aspect} w-full max-w-xs`}>
        {value ? (
          <>
            <img src={imageUrl(value)} alt="" className="h-full w-full object-cover border border-paper/10" />
            <div className="absolute bottom-2 right-2 flex gap-2">
              <button type="button" onClick={() => inputRef.current?.click()} className="bg-void/80 px-2 py-1 font-mono text-[11px] text-paper hover:text-glow">
                CAMBIAR
              </button>
              <button type="button" onClick={() => onChange('')} className="bg-void/80 px-2 py-1 font-mono text-[11px] text-paper hover:text-brasa">
                QUITAR
              </button>
            </div>
          </>
        ) : (
          <label
            className={`${dropZone} h-full`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              handleFiles(e.dataTransfer.files)
            }}
            onClick={() => inputRef.current?.click()}
          >
            {uploading ? 'SUBIENDO…' : 'ARRASTRA UNA FOTO O HAZ CLIC'}
          </label>
        )}
        {uploading && value && <div className="absolute inset-0 flex items-center justify-center bg-void/70 font-mono text-xs">SUBIENDO…</div>}
      </div>
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => handleFiles(e.target.files)} />
      {error && <p className="font-mono text-xs text-brasa">{error}</p>}
    </div>
  )
}

// Galería ordenable: agregar varias, mover y quitar.
export function GalleryUploader({ label, value, onChange, max = 12 }) {
  const { inputRef, uploading, error, handleFiles } = useUpload((urls) => onChange([...value, ...urls].slice(0, max)))

  function move(index, delta) {
    const next = [...value]
    const target = index + delta
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-xs text-bruma tracking-wide uppercase">
        {label} ({value.length}/{max})
      </span>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
        {value.map((url, index) => (
          <div key={url} className="group relative aspect-square">
            <img src={imageUrl(url)} alt="" className="h-full w-full object-cover border border-paper/10" />
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-void/80 opacity-0 group-hover:opacity-100 transition-opacity font-mono text-[11px]">
              <button type="button" aria-label="Mover a la izquierda" onClick={() => move(index, -1)} className="px-1.5 py-0.5 hover:text-glow">
                ←
              </button>
              <button type="button" aria-label="Quitar foto" onClick={() => onChange(value.filter((_, i) => i !== index))} className="px-1.5 py-0.5 hover:text-brasa">
                ✕
              </button>
              <button type="button" aria-label="Mover a la derecha" onClick={() => move(index, 1)} className="px-1.5 py-0.5 hover:text-glow">
                →
              </button>
            </div>
          </div>
        ))}
        {value.length < max && (
          <label
            className={`${dropZone} aspect-square`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              handleFiles(e.dataTransfer.files)
            }}
            onClick={() => inputRef.current?.click()}
          >
            {uploading ? '…' : '+ FOTOS'}
          </label>
        )}
      </div>
      <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={(e) => handleFiles(e.target.files)} />
      {error && <p className="font-mono text-xs text-brasa">{error}</p>}
    </div>
  )
}
