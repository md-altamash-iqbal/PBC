import {
  PencilRuler, Building2, House, Sofa, HardHat, Compass, Calculator,
  Hammer, Paintbrush, Wrench, Ruler, Construction, Trees, Warehouse,
} from "lucide-react";

const icons = {
  __proto__: null,
  PencilRuler, Building2, House, Sofa, HardHat, Compass, Calculator,
  Hammer, Paintbrush, Wrench, Ruler, Construction, Trees, Warehouse,
};

export default function ServiceIcon({ name, ...props }) {
  const Icon = icons[name] || Building2;
  return <Icon aria-hidden="true" {...props} />;
}
