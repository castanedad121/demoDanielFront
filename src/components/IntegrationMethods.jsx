import { RiArrowDownSLine } from "react-icons/ri";

export const IntegrationMethods = ({
  integrationMethod,
  setIntegrationMethod,
  renderOptions,
  setRenderOptions,
  urlRedirect,
  setUrlRedirect,
  viewIntegrationMethods,
  setViewIntegrationMethods,
}) => {
  const handleSelectMethod = (method) => {
    if (method === "popUp") {
      setIntegrationMethod({ popUp: true, embebed: false, redirect: false });
    } else if (method === "embebed") {
      setIntegrationMethod({ popUp: false, embebed: true, redirect: false });
    } else if (method === "redirect") {
      setIntegrationMethod({ popUp: false, embebed: false, redirect: true });
    }
  };

  const handleRedirectUrlChange = (field, value) => {
    setRenderOptions((prev) => ({
      ...prev,
      redirectUrls: {
        ...prev.redirectUrls,
        [field]: value,
      },
    }));
  };

  const methods = [
    { id: "popUp", label: "Pop-up", icon: "🪟", active: integrationMethod.popUp },
    { id: "embebed", label: "Embebido", icon: "📦", active: integrationMethod.embebed },
    { id: "redirect", label: "Redirect", icon: "↗️", active: integrationMethod.redirect },
  ];

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewIntegrationMethods(!viewIntegrationMethods)}
      >
        <h2>🔗 Métodos de integración (render)</h2>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewIntegrationMethods ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${
          !viewIntegrationMethods ? "hidden-section" : ""
        }`}
      >
        <div className="flex flex-col gap-3 px-1">
          <div className="flex gap-2 flex-wrap">
            {methods.map((m) => (
              <button
                type="button"
                key={m.id}
                className={`pill-btn ${m.active ? "active" : "inactive"}`}
                onClick={() => handleSelectMethod(m.id)}
              >
                {m.icon} {m.label}
              </button>
            ))}
          </div>

          {/* Embedded options */}
          {integrationMethod.embebed && (
            <div className="sub-card flex flex-col gap-2.5">
              <div className="flex flex-col gap-1">
                <label className="field-label">
                  Contenedor (<code>render.container</code>)
                </label>
                <input
                  type="text"
                  value={renderOptions.container}
                  onChange={(e) =>
                    setRenderOptions((prev) => ({
                      ...prev,
                      container: e.target.value,
                    }))
                  }
                  placeholder="#iframe-payment"
                  className="config-input"
                />
              </div>
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="config-checkbox"
                  checked={renderOptions.showButtonProcessForm}
                  onChange={(e) =>
                    setRenderOptions((prev) => ({
                      ...prev,
                      showButtonProcessForm: e.target.checked,
                    }))
                  }
                />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Mostrar botón de pago interno (<code>showButtonProcessForm</code>)
                </span>
              </label>
            </div>
          )}

          {/* Redirect options */}
          {integrationMethod.redirect && (
            <div className="sub-card flex flex-col gap-2.5">
              <div className="flex flex-col gap-1">
                <label className="field-label">
                  urlRedirect*{" "}
                  <span className="opacity-60 font-normal">
                    (obligatorio en Redirect)
                  </span>
                </label>
                <input
                  type="text"
                  value={urlRedirect}
                  onChange={(e) => setUrlRedirect(e.target.value)}
                  placeholder="https://www.tu-web.com/respuesta/"
                  className="config-input"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="field-label">redirectUrls.onSuccess</label>
                <input
                  type="text"
                  value={renderOptions.redirectUrls.onSuccess}
                  onChange={(e) =>
                    handleRedirectUrlChange("onSuccess", e.target.value)
                  }
                  placeholder="https://www.tu-web.com/onSuccess/"
                  className="config-input"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="field-label">redirectUrls.onError</label>
                <input
                  type="text"
                  value={renderOptions.redirectUrls.onError}
                  onChange={(e) =>
                    handleRedirectUrlChange("onError", e.target.value)
                  }
                  placeholder="https://www.tu-web.com/onError/"
                  className="config-input"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="field-label">redirectUrls.onCancel</label>
                <input
                  type="text"
                  value={renderOptions.redirectUrls.onCancel}
                  onChange={(e) =>
                    handleRedirectUrlChange("onCancel", e.target.value)
                  }
                  placeholder="https://www.tu-web.com/onCancel/"
                  className="config-input"
                />
              </div>
            </div>
          )}

          {/* Global showButtonProcessForm when not embedded */}
          {!integrationMethod.embebed && (
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="config-checkbox"
                checked={renderOptions.showButtonProcessForm}
                onChange={(e) =>
                  setRenderOptions((prev) => ({
                    ...prev,
                    showButtonProcessForm: e.target.checked,
                  }))
                }
              />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                <code>render.showButtonProcessForm</code>
              </span>
            </label>
          )}
        </div>
      </div>
    </div>
  );
};
