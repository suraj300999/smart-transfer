
export let isProduction = false;

export const getCurrentUrl = () => {
  return isProduction
    ? "https://api.virtueanalytics.com/api"
    : "https://tech.virtueanalytics.com/v-api";
};

export const getCurrentOrgLogo = (accessKeyword: string) => {
  switch (accessKeyword) {
    case "atc":
      return "https://cdn.virtueanalytics.com/cache/Academic-Tutoring-%20logo-virtue.png";
    default:
      return "https://cdn.virtueanalytics.com/cache/top5-college-finalcia-lsuccess.png";
  }
};
