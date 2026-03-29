import type { LucideProps } from "lucide-react";
import {
    BriefcaseBusiness,
    CodeXml,
    Compass,
    GraduationCap,
    Lightbulb,
} from "lucide-react";

export type ExperiencePositionIconType =
    | "code"
    | "design"
    | "education"
    | "business"
    | "idea";

const iconMap: Record<ExperiencePositionIconType, React.ComponentType<LucideProps>> = {
    code: CodeXml,
    design: Compass,
    education: GraduationCap,
    business: BriefcaseBusiness,
    idea: Lightbulb,
};

export function ExperienceIcon({
    icon,
    ...props
}: {
    icon?: ExperiencePositionIconType;
} & LucideProps) {
    const IconComponent = icon ? iconMap[icon] : BriefcaseBusiness;
    return <IconComponent {...props} />;
}
