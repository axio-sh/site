import { icons } from "@tessera/ui";
import IconList from "@/components/IconList";
import { APP_POINTS } from "@/lib/app";

/** What the app does, each point with its icon: the app's page and the agent's page both show it. */
export default function AppPoints() {
  return (
    <IconList
      items={APP_POINTS.map((point) => {
        const Icon = icons[`${point.icon}Icon`];
        return { icon: <Icon />, text: point.text };
      })}
    />
  );
}
