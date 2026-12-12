import { DesignFoundations } from '@/pages/design-foundations';
import { EngineeringCheck } from '@/pages/engineering-check';

export function App({ isEngineeringCheck }: { isEngineeringCheck: boolean }) {
  return isEngineeringCheck ? <EngineeringCheck /> : <DesignFoundations />;
}
