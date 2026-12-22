import { RiArrowDownSLine } from "react-icons/ri";

export const ThemeColor = ({
  appearance,
  setAppearance,
  viewThemeColor,
  setViewThemeColor,
}) => {
  const { theme, styleInput } = appearance;

  const themes = [
    { id: window.Izipay?.enums?.theme?.RED || "red", color: "#FF4240", hColor: "bg-[#FF4240]", label: "Red" },
    { id: window.Izipay?.enums?.theme?.LIGHT_RED || "lightred", color: "#FF8A00", hColor: "bg-[#FF8A00]", label: "LightRed" },
    { id: window.Izipay?.enums?.theme?.GREEN || "green", color: "#00A09D", hColor: "bg-[#00A09D]", label: "Green" },
    { id: window.Izipay?.enums?.theme?.PURPLE || "purple", color: "#8A65DA", hColor: "bg-[#8A65DA]", label: "Purple" },
    { id: window.Izipay?.enums?.theme?.BLACK || "black", color: "#333333", hColor: "bg-[#333333]", label: "Black" },
    { id: window.Izipay?.enums?.theme?.BLUE || "blue", color: "#0570DE", hColor: "bg-[#0570DE]", label: "Blue" },
    { id: window.Izipay?.enums?.theme?.LIGHTGREEN || "ligthgreen", color: "#3DD2CE", hColor: "bg-[#3DD2CE]", label: "LightGreen" },
  ];

  const styleInputOptions = [
    { value: "", label: "Omitir" },
    { value: "normal", label: "normal" },
    { value: "compact", label: "compact" },
  ];

  const handleTheme = (t) => {
    setAppearance((prev) => ({
      ...prev,
      theme: t.id,
      hColor: `${t.hColor} text-white border border-white`,
    }));
  };

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewThemeColor(!viewThemeColor)}
      >
        <h2>🎨 Tema de color y styleInput</h2>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewThemeColor ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${!viewThemeColor ? "hidden-section" : ""}`}
      >
        <div className="flex flex-col gap-4 px-1">
          <div className="flex flex-wrap gap-4 items-center justify-center">
            {themes.map((t) => (
              <div key={t.id} className="flex flex-col items-center gap-1.5">
                <div
                  className={`color-swatch ${t.id === theme ? "active" : ""}`}
                  style={{ backgroundColor: t.color }}
                  onClick={() => handleTheme(t)}
                  title={`${t.label} (${t.id})`}
                />
                <span className="text-[0.65rem] text-slate-500 dark:text-gray-400">
                  {t.label}
                </span>
              </div>
            ))}
          </div>

          <div className="sub-card flex flex-col gap-2">
            <label className="field-label">
              appearance.styleInput{" "}
              <span className="opacity-60 font-normal">(opcional)</span>
            </label>
            <div className="flex gap-2 flex-wrap">
              {styleInputOptions.map((option) => (
                <button
                  type="button"
                  key={option.value || "omit"}
                  onClick={() =>
                    setAppearance((prev) => ({
                      ...prev,
                      styleInput: option.value,
                    }))
                  }
                  className={`pill-btn ${
                    (styleInput || "") === option.value ? "active" : "inactive"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
