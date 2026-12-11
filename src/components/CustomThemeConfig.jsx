import { RiArrowDownSLine } from "react-icons/ri";

const ColorField = ({ label, value, onChange, placeholder = "#000000" }) => {
  const isHex = /^#[0-9A-Fa-f]{6}$/.test(value || "");
  return (
    <div className="flex flex-col gap-1">
      <label className="field-label">{label}</label>
      <div className="flex items-center gap-1.5">
        <input
          type="color"
          value={isHex ? value : "#1A90FF"}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer border border-black/10 dark:border-white/10 bg-transparent p-0.5 shrink-0"
          title="Selector de color"
        />
        <input
          type="text"
          maxLength={60}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="config-input text-xs py-1.5"
        />
      </div>
    </div>
  );
};

export const INITIAL_CUSTOM_THEME = {
  name: "Tema principal",
  font: "Inter",
  isModeAdvance: true,
  colors: {
    backgroundColor: "",
    textColor: "",
    primary: {
      background: "",
      color: "",
    },
    button: {
      primary: {
        color: "",
        background: "",
        mainColor: "",
        activeColor: "",
      },
    },
    select: {
      primary: {
        color: "",
        borderColor: "",
        arrow: {
          down: "",
          up: "",
        },
        boxShadow: "",
      },
    },
    text: {
      color: "",
    },
    input: {
      color: "",
      borderColor: "",
      boxShadow: "",
    },
  },
};

export const CustomThemeConfig = ({
  customThemeEnabled,
  setCustomThemeEnabled,
  customTheme,
  setCustomTheme,
  viewCustomTheme,
  setViewCustomTheme,
}) => {
  const setTop = (field, val) =>
    setCustomTheme((prev) => ({ ...prev, [field]: val }));

  const setColorTop = (field, val) =>
    setCustomTheme((prev) => ({
      ...prev,
      colors: { ...prev.colors, [field]: val },
    }));

  const setColorNested = (group, field, val) =>
    setCustomTheme((prev) => ({
      ...prev,
      colors: {
        ...prev.colors,
        [group]: { ...prev.colors[group], [field]: val },
      },
    }));

  const setDeepNested = (group, sub, field, val) =>
    setCustomTheme((prev) => ({
      ...prev,
      colors: {
        ...prev.colors,
        [group]: {
          ...prev.colors[group],
          [sub]: {
            ...prev.colors[group][sub],
            [field]: val,
          },
        },
      },
    }));

  const setSelectArrow = (dir, val) =>
    setCustomTheme((prev) => ({
      ...prev,
      colors: {
        ...prev.colors,
        select: {
          ...prev.colors.select,
          primary: {
            ...prev.colors.select.primary,
            arrow: {
              ...prev.colors.select.primary.arrow,
              [dir]: val,
            },
          },
        },
      },
    }));

  const applySamplePreset = () => {
    setCustomTheme({
      name: "Izipay Pro",
      font: "Inter",
      isModeAdvance: true,
      colors: {
        backgroundColor: "#FFFFFF",
        textColor: "#0F172A",
        primary: {
          background: "#1A90FF",
          color: "#FFFFFF",
        },
        button: {
          primary: {
            color: "#FFFFFF",
            background: "#1A90FF",
            mainColor: "#1A90FF",
            activeColor: "#0369A1",
          },
        },
        select: {
          primary: {
            color: "#0F172A",
            borderColor: "#CBD5E1",
            arrow: {
              down: "#1A90FF",
              up: "#0369A1",
            },
            boxShadow: "0 0 0 2px rgba(26,144,255,0.2)",
          },
        },
        text: {
          color: "#1E293B",
        },
        input: {
          color: "#0F172A",
          borderColor: "#CBD5E1",
          boxShadow: "0 0 0 2px rgba(26,144,255,0.2)",
        },
      },
    });
    if (!customThemeEnabled) setCustomThemeEnabled(true);
  };

  const resetTheme = () => {
    setCustomTheme(JSON.parse(JSON.stringify(INITIAL_CUSTOM_THEME)));
  };

  const c = customTheme.colors;

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewCustomTheme(!viewCustomTheme)}
      >
        <div className="flex items-center gap-2">
          <h2>🖌️ Tema personalizado (appearance.customTheme)</h2>
          <span
            className={`section-badge ${
              customThemeEnabled ? "active" : "optional"
            }`}
          >
            {customThemeEnabled ? "Activo" : "Opcional"}
          </span>
        </div>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewCustomTheme ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${
          !viewCustomTheme ? "hidden-section" : ""
        }`}
      >
        <div className="flex flex-col gap-3 px-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="config-checkbox"
                checked={customThemeEnabled}
                onChange={(e) => setCustomThemeEnabled(e.target.checked)}
              />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Activar <code>appearance.customTheme</code>
              </span>
            </label>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={applySamplePreset}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
              >
                ✨ Cargar ejemplo
              </button>
              {customThemeEnabled && (
                <button
                  type="button"
                  onClick={resetTheme}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-500/10 text-slate-600 dark:text-slate-300 hover:bg-slate-500/20 transition-colors"
                >
                  Limpiar
                </button>
              )}
            </div>
          </div>

          {customThemeEnabled && (
            <div className="flex flex-col gap-3">
              {/* General properties */}
              <div className="sub-card grid grid-cols-2 gap-2.5">
                <div className="flex flex-col gap-1">
                  <label className="field-label">name (3-20)</label>
                  <input
                    type="text"
                    maxLength={20}
                    value={customTheme.name}
                    onChange={(e) => setTop("name", e.target.value)}
                    placeholder="Tema principal"
                    className="config-input"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="field-label">font (3-60)</label>
                  <input
                    type="text"
                    maxLength={60}
                    value={customTheme.font}
                    onChange={(e) => setTop("font", e.target.value)}
                    placeholder="Inter, Roboto, Calibri..."
                    className="config-input"
                  />
                </div>
                <label className="col-span-2 flex items-center gap-2 cursor-pointer select-none pt-0.5">
                  <input
                    type="checkbox"
                    className="config-checkbox"
                    checked={customTheme.isModeAdvance}
                    onChange={(e) => setTop("isModeAdvance", e.target.checked)}
                  />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Modo avanzado (<code>isModeAdvance</code>)
                  </span>
                </label>
              </div>

              {/* Base & Primary colors */}
              <div className="sub-card flex flex-col gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Colores base y primario
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <ColorField
                    label="backgroundColor"
                    value={c.backgroundColor}
                    onChange={(v) => setColorTop("backgroundColor", v)}
                  />
                  <ColorField
                    label="textColor"
                    value={c.textColor}
                    onChange={(v) => setColorTop("textColor", v)}
                  />
                  <ColorField
                    label="primary.background"
                    value={c.primary.background}
                    onChange={(v) => setColorNested("primary", "background", v)}
                  />
                  <ColorField
                    label="primary.color"
                    value={c.primary.color}
                    onChange={(v) => setColorNested("primary", "color", v)}
                  />
                  <ColorField
                    label="text.color"
                    value={c.text.color}
                    onChange={(v) => setColorNested("text", "color", v)}
                  />
                </div>
              </div>

              {/* Button Primary */}
              <div className="sub-card flex flex-col gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  button.primary
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <ColorField
                    label="color"
                    value={c.button.primary.color}
                    onChange={(v) => setDeepNested("button", "primary", "color", v)}
                  />
                  <ColorField
                    label="background"
                    value={c.button.primary.background}
                    onChange={(v) => setDeepNested("button", "primary", "background", v)}
                  />
                  <ColorField
                    label="mainColor"
                    value={c.button.primary.mainColor}
                    onChange={(v) => setDeepNested("button", "primary", "mainColor", v)}
                  />
                  <ColorField
                    label="activeColor"
                    value={c.button.primary.activeColor}
                    onChange={(v) => setDeepNested("button", "primary", "activeColor", v)}
                  />
                </div>
              </div>

              {/* Input */}
              <div className="sub-card flex flex-col gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  input
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <ColorField
                    label="input.color"
                    value={c.input.color}
                    onChange={(v) => setColorNested("input", "color", v)}
                  />
                  <ColorField
                    label="input.borderColor"
                    value={c.input.borderColor}
                    onChange={(v) => setColorNested("input", "borderColor", v)}
                  />
                  <div className="col-span-2 flex flex-col gap-1">
                    <label className="field-label">input.boxShadow</label>
                    <input
                      type="text"
                      maxLength={60}
                      value={c.input.boxShadow}
                      onChange={(e) =>
                        setColorNested("input", "boxShadow", e.target.value)
                      }
                      placeholder="Ej: 0 0 0 2px rgba(26,144,255,0.2)"
                      className="config-input text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Select Primary */}
              <div className="sub-card flex flex-col gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  select.primary
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <ColorField
                    label="color"
                    value={c.select.primary.color}
                    onChange={(v) => setDeepNested("select", "primary", "color", v)}
                  />
                  <ColorField
                    label="borderColor"
                    value={c.select.primary.borderColor}
                    onChange={(v) =>
                      setDeepNested("select", "primary", "borderColor", v)
                    }
                  />
                  <ColorField
                    label="arrow.down"
                    value={c.select.primary.arrow.down}
                    onChange={(v) => setSelectArrow("down", v)}
                  />
                  <ColorField
                    label="arrow.up"
                    value={c.select.primary.arrow.up}
                    onChange={(v) => setSelectArrow("up", v)}
                  />
                  <div className="col-span-2 flex flex-col gap-1">
                    <label className="field-label">select.primary.boxShadow</label>
                    <input
                      type="text"
                      maxLength={60}
                      value={c.select.primary.boxShadow}
                      onChange={(e) =>
                        setDeepNested(
                          "select",
                          "primary",
                          "boxShadow",
                          e.target.value
                        )
                      }
                      placeholder="Ej: 0 0 0 2px rgba(26,144,255,0.2)"
                      className="config-input text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
