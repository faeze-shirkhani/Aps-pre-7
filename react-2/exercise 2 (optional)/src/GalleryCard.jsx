export default function GalleryCard({src, alt}) {
  return (
    <div className="gallery-item">
      <img src={src} alt={alt} className="gallery-image"/>
    </div>
  )
}
