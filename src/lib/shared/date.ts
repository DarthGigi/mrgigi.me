import { DISPLAY_TIME_ZONE } from "#lib/constants";

const shortDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: DISPLAY_TIME_ZONE
});

function formatDate(value: string | undefined) {
  const date = new Date(value ?? "");

  return Number.isNaN(date.getTime()) ? null : shortDate.format(date);
}

export { formatDate };
