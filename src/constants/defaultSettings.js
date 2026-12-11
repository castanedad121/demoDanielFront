export const DEFAULT_APP_SETTINGS = {
  environment: "sandbox",
  credentials: {
    PEN: {
      merchantCode: "4004353",
      publicKey: "VErethUtraQuxas57wuMuquprADrAHAb",
      hashKey: "Xom5Hlt9eSWoylYuBrenIbOsTljEdefR",
    },
    USD: {
      merchantCode: "6001834",
      publicKey: "VErethUtraQuxas57wuMuquprADrAHAb",
      hashKey: "Xom5Hlt9eSWoylYuBrenIbOsTljEdefR",
    },
  },
};

export const cloneDefaultSettings = () =>
  JSON.parse(JSON.stringify(DEFAULT_APP_SETTINGS));
