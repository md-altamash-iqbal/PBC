import { useState } from "react";
import { Building2 } from "lucide-react";
import { projectPhotos } from "../../data/projects";

export default function ProjectImage({ src, alt, className }) {
  const [failed, setFailed] = useState(null);
  const photo = src || projectPhotos.get(alt);
  if (!photo || failed === photo) {
    return (
      <div className={className + " flex items-center justify-center bg-[#102844] text-[#F4B400]"}
           role="img" aria-label={alt + " — photo unavailable"}>
        <Building2 size={54} strokeWidth={1.25} />
      </div>
    );
  }
  return <img src={photo} alt={alt} className={className} loading="lazy"
              referrerPolicy="no-referrer" onError={() => setFailed(photo)} />;
}
