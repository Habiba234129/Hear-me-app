export type Feature = {
  id: string;
  icon: string;
  title: string;
  description: string;
  route?:
    | "/alert-profiles"
    | "/settings"
    | "/phrases"
    | "/scenarios"
    | "/translation"
    | "/communication"
    | "/speech-to-text";
};
