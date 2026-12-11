import { RiArrowDownSLine } from "react-icons/ri";

export const ShippingInfo = ({
  shippingEnabled,
  setShippingEnabled,
  shippingData,
  setShippingData,
  billingData,
  viewShippingInfo,
  setViewShippingInfo,
}) => {
  const handleChange = (field, value) => {
    setShippingData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCopyFromBilling = () => {
    setShippingData({
      firstName: billingData.firstName || "",
      lastName: billingData.lastName || "",
      email: billingData.email || "",
      phoneNumber: billingData.phoneNumber || "",
      street: billingData.street || "",
      city: billingData.city || "",
      state: billingData.state || "",
      country: billingData.country || "PE",
      postalCode: billingData.postalCode || "",
      documentType: billingData.documentType || "DNI",
      document: billingData.document || "",
    });
    if (!shippingEnabled) setShippingEnabled(true);
  };

  const fields = [
    { key: "firstName", label: "Nombres", placeholder: "Ej: Lucho" },
    { key: "lastName", label: "Apellidos", placeholder: "Ej: Torres" },
    { key: "email", label: "Email", placeholder: "Ej: luchotorres@izipay.pe" },
    { key: "phoneNumber", label: "Teléfono", placeholder: "Ej: 989897960" },
    { key: "street", label: "Dirección", placeholder: "Ej: Av. Jorge Chávez 275" },
    { key: "city", label: "Ciudad", placeholder: "Ej: Lima" },
    { key: "state", label: "Estado/Departamento", placeholder: "Ej: Lima" },
    { key: "country", label: "País (ISO)", placeholder: "Ej: PE", maxLength: 2 },
    { key: "postalCode", label: "Código Postal", placeholder: "Ej: 15000" },
    { key: "document", label: "Nro. Documento", placeholder: "Ej: 12345679" },
  ];

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewShippingInfo(!viewShippingInfo)}
      >
        <div className="flex items-center gap-2">
          <h2>🚚 Datos de envío (shipping)</h2>
          <span
            className={`section-badge ${
              shippingEnabled ? "active" : "optional"
            }`}
          >
            {shippingEnabled ? "Activo" : "Opcional"}
          </span>
        </div>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewShippingInfo ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${
          !viewShippingInfo ? "hidden-section" : ""
        }`}
      >
        <div className="flex flex-col gap-3 px-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="config-checkbox"
                checked={shippingEnabled}
                onChange={(e) => setShippingEnabled(e.target.checked)}
              />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Incluir objeto <code>shipping</code> en config
              </span>
            </label>
            <button
              type="button"
              onClick={handleCopyFromBilling}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
            >
              📋 Copiar desde Billing
            </button>
          </div>

          {shippingEnabled && (
            <div className="grid grid-cols-2 gap-2">
              {fields.map(({ key, label, placeholder, maxLength }) => (
                <div key={key} className="flex flex-col gap-1">
                  <label className="field-label">{label}</label>
                  <input
                    type="text"
                    maxLength={maxLength}
                    value={shippingData[key] || ""}
                    onChange={(e) => handleChange(key, e.target.value)}
                    placeholder={placeholder}
                    className="config-input"
                  />
                </div>
              ))}
              <div className="flex flex-col gap-1">
                <label className="field-label">Tipo de Documento</label>
                <select
                  value={shippingData.documentType}
                  onChange={(e) => handleChange("documentType", e.target.value)}
                  className="config-select"
                >
                  <option value="DNI">DNI</option>
                  <option value="CE">CE</option>
                  <option value="PASAPORTE">PASAPORTE</option>
                  <option value="RUC">RUC</option>
                  <option value="OTROS">OTROS</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
