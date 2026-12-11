import { RiArrowDownSLine } from "react-icons/ri";

export const CardEncryptedConfig = ({
  cardEnabled,
  setCardEnabled,
  cardData,
  setCardData,
  viewCardConfig,
  setViewCardConfig,
}) => {
  const handleChange = (field, value) => {
    setCardData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewCardConfig(!viewCardConfig)}
      >
        <div className="flex items-center gap-2">
          <h2>🔐 Tarjeta encriptada RSA (card)</h2>
          <span
            className={`section-badge ${cardEnabled ? "active" : "optional"}`}
          >
            {cardEnabled ? "Activo" : "Opcional"}
          </span>
        </div>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewCardConfig ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${!viewCardConfig ? "hidden-section" : ""}`}
      >
        <div className="flex flex-col gap-3 px-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              className="config-checkbox"
              checked={cardEnabled}
              onChange={(e) => setCardEnabled(e.target.checked)}
            />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Incluir objeto <code>card</code> (valores RSA en Base64)
            </span>
          </label>

          {cardEnabled && (
            <div className="sub-card flex flex-col gap-2.5">
              <div className="flex flex-col gap-1">
                <label className="field-label">Marca (card.brand)</label>
                <select
                  value={cardData.brand}
                  onChange={(e) => handleChange("brand", e.target.value)}
                  className="config-select"
                >
                  <option value="">-- Seleccionar --</option>
                  <option value="VS">VS — Visa</option>
                  <option value="MC">MC — MasterCard</option>
                  <option value="AE">AE — Amex</option>
                  <option value="DN">DN — Diners</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="field-label">
                  pan <span className="opacity-60 font-normal">(RSA Base64, máx 344)</span>
                </label>
                <input
                  type="text"
                  maxLength={344}
                  value={cardData.pan}
                  onChange={(e) => handleChange("pan", e.target.value)}
                  placeholder="XVGRpy8X/OHHo8jPi/V6TEm+BQxY8o9cixbClcaCxgA="
                  className="config-input font-mono text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="field-label">expirationMonth (RSA)</label>
                  <input
                    type="text"
                    maxLength={344}
                    value={cardData.expirationMonth}
                    onChange={(e) =>
                      handleChange("expirationMonth", e.target.value)
                    }
                    placeholder="Base64 RSA..."
                    className="config-input font-mono text-xs"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="field-label">expirationYear (RSA)</label>
                  <input
                    type="text"
                    maxLength={344}
                    value={cardData.expirationYear}
                    onChange={(e) =>
                      handleChange("expirationYear", e.target.value)
                    }
                    placeholder="Base64 RSA..."
                    className="config-input font-mono text-xs"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="field-label">cvc (RSA Base64)</label>
                <input
                  type="text"
                  maxLength={344}
                  value={cardData.cvc}
                  onChange={(e) => handleChange("cvc", e.target.value)}
                  placeholder="UFaenxoryNz6nvfwsM1AcA=="
                  className="config-input font-mono text-xs"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
