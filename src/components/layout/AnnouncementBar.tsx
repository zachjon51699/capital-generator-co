import { isPrelaunch, site } from "@/config/site";

export function AnnouncementBar() {
  if (!site.announcement.enabled) return null;
  const message = isPrelaunch()
    ? site.announcement.prelaunch
    : site.announcement.operational || site.announcement.prelaunch;
  if (!message) return null;

  return (
    <div className="bg-navy-800 px-4 py-2 text-center font-sans text-xs leading-5 text-white sm:text-sm">
      {message}
    </div>
  );
}
