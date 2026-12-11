import { RiArrowDownSLine } from "react-icons/ri";

export const AmountInput = ({
  amount,
  setAmount,
  configCurrency,
  setConfigCurrency,
  orderOptions,
  setOrderOptions,
  facilitatorCode,
  setFacilitatorCode,
  viewAmountInput,
  setViewAmountInput,
  appSettings,
}) => {
  const { currency, merchantCode } = configCurrency;

  const handleChange = (e) => {
    const value = e.target.value;
    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value);
    }
  };

  const handleBlur = () => {
    if (amount !== "") {
      setAmount(parseFloat(amount).toFixed(2));
    }
  };

  const handleCurrency = (event) => {
    const selectedCurrency = event.currentTarget.id;
    const dynamicMerchantCode =
      selectedCurrency === "PEN"
        ? appSettings?.credentials?.PEN?.merchantCode
        : appSettings?.credentials?.USD?.merchantCode;

    setConfigCurrency({
      currency: selectedCurrency,
      merchantCode: dynamicMerchantCode || "4004353",
    });
  };

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewAmountInput(!viewAmountInput)}
      >
        <h2>💰 Monto, moneda y orden (order)</h2>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewAmountInput ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${!viewAmountInput ? "hidden-section" : ""}`}
      >
        <div className="flex flex-col gap-3 px-1">
          {/* Amount & Currency */}
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex flex-col gap-1">
              <label className="field-label">Monto (amount*)</label>
              <input
                type="text"
                value={amount}
                onChange={handleChange}
                onBlur={handleBlur}
                inputMode="decimal"
                placeholder="1.99"
                className="config-input w-[130px]"
              />
            </div>
            <div className="flex gap-2 pb-0.5">
              <button
                type="button"
                id="PEN"
                className={`pill-btn ${
                  currency === "PEN" ? "active" : "inactive"
                }`}
                onClick={handleCurrency}
              >
                🇵🇪 Soles
              </button>
              <button
                type="button"
                id="USD"
                className={`pill-btn ${
                  currency === "USD" ? "active" : "inactive"
                }`}
                onClick={handleCurrency}
              >
                🇺🇸 Dólares
              </button>
            </div>
          </div>

          {/* Merchant info & facilitatorCode */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex flex-col gap-1">
              <label className="field-label">merchantCode*</label>
              <input
                type="text"
                value={merchantCode}
                readOnly
                className="config-input opacity-75 cursor-not-allowed"
                title="Se configura en Configuración Avanzada"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="field-label">
                facilitatorCode{" "}
                <span className="opacity-60 font-normal">(opcional)</span>
              </label>
              <input
                type="text"
                value={facilitatorCode}
                maxLength={15}
                onChange={(e) => setFacilitatorCode(e.target.value)}
                placeholder="Ej: 4000901"
                className="config-input"
              />
            </div>
          </div>

          {/* Order optional fields: installments, deferred, showAmount */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex flex-col gap-1">
              <label className="field-label">
                Cuotas (installments){" "}
                <span className="opacity-60 font-normal">(2 dígitos)</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                value={orderOptions.installments}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "").slice(0, 2);
                  setOrderOptions((prev) => ({ ...prev, installments: val }));
                }}
                placeholder="Ej: 00, 03, 06"
                className="config-input"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="field-label">
                Diferido (deferred){" "}
                <span className="opacity-60 font-normal">(1 dígito)</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={orderOptions.deferred}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "").slice(0, 1);
                  setOrderOptions((prev) => ({ ...prev, deferred: val }));
                }}
                placeholder="Ej: 0"
                className="config-input"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              className="config-checkbox"
              checked={orderOptions.showAmount}
              onChange={(e) =>
                setOrderOptions((prev) => ({
                  ...prev,
                  showAmount: e.target.checked,
                }))
              }
            />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Mostrar monto en el botón "Pagar" (<code>order.showAmount</code>)
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};
