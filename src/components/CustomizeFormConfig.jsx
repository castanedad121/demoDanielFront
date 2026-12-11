import { RiArrowDownSLine, RiAddLine, RiDeleteBin6Line } from "react-icons/ri";

const PAYMENT_METHOD_OPTIONS = [
  "CARD",
  "QR",
  "APPLE_PAY",
  "YAPE_CODE",
  "PAGO_PUSH",
];

const FIELD_NAME_OPTIONS = [
  "cardNumber",
  "expirationDate",
  "securityCode",
  "firstName",
  "lastName",
  "email",
  "typeDocument",
  "documentNumber",
  "installments",
  "deferred",
];

const ACTION_PAY_TEXT_OPTIONS = [
  "Pagar",
  "Aceptar pagar",
  "Pague aquí",
  "Cobrar",
  "Comprar",
  "Continuar",
  "Contribuir",
  "Confirmar Pago",
  "Donar",
  "Efectuar Pago",
  "Recargar",
];

const VISIBILITY_FLAGS = [
  { key: "hideOrderNumber", label: "Ocultar número de pedido (hideOrderNumber)" },
  { key: "hideResultScreen", label: "Ocultar pantalla de resultados (hideResultScreen)" },
  { key: "hideLogo", label: "Ocultar logo (hideLogo)" },
  { key: "hideShakeValidation", label: "Desactivar vibración en error (hideShakeValidation)" },
  { key: "hideGlobalErrors", label: "Ocultar errores globales (hideGlobalErrors)" },
  {
    key: "hideMessageActivateOnlinePurchases",
    label: "Ocultar aviso de compras por internet (hideMessageActivateOnlinePurchases)",
  },
];

export const INITIAL_CUSTOMIZE_CONFIG = {
  visibility: {
    hideOrderNumber: false,
    hideResultScreen: false,
    hideLogo: false,
    hideShakeValidation: false,
    hideGlobalErrors: false,
    hideMessageActivateOnlinePurchases: false,
  },
  elements: [],
};

export const CustomizeFormConfig = ({
  customizeEnabled,
  setCustomizeEnabled,
  customizeConfig,
  setCustomizeConfig,
  viewCustomize,
  setViewCustomize,
}) => {
  const toggleVisibility = (key, checked) => {
    setCustomizeConfig((prev) => ({
      ...prev,
      visibility: {
        ...prev.visibility,
        [key]: checked,
      },
    }));
  };

  const addElement = () => {
    setCustomizeConfig((prev) => ({
      ...prev,
      elements: [
        ...prev.elements,
        {
          paymentMethod: "CARD",
          order: prev.elements.length + 1,
          actionPay: "",
          fields: [],
        },
      ],
    }));
  };

  const removeElement = (elIndex) => {
    setCustomizeConfig((prev) => ({
      ...prev,
      elements: prev.elements.filter((_, idx) => idx !== elIndex),
    }));
  };

  const updateElement = (elIndex, field, value) => {
    setCustomizeConfig((prev) => ({
      ...prev,
      elements: prev.elements.map((el, idx) =>
        idx === elIndex ? { ...el, [field]: value } : el
      ),
    }));
  };

  const addFieldToElement = (elIndex) => {
    setCustomizeConfig((prev) => ({
      ...prev,
      elements: prev.elements.map((el, idx) => {
        if (idx !== elIndex) return el;
        return {
          ...el,
          fields: [
            ...el.fields,
            {
              name: "cardNumber",
              order: el.fields.length + 1,
              visible: true,
              groupName: "",
            },
          ],
        };
      }),
    }));
  };

  const removeFieldFromElement = (elIndex, fIndex) => {
    setCustomizeConfig((prev) => ({
      ...prev,
      elements: prev.elements.map((el, idx) => {
        if (idx !== elIndex) return el;
        return {
          ...el,
          fields: el.fields.filter((_, i) => i !== fIndex),
        };
      }),
    }));
  };

  const updateFieldInElement = (elIndex, fIndex, key, value) => {
    setCustomizeConfig((prev) => ({
      ...prev,
      elements: prev.elements.map((el, idx) => {
        if (idx !== elIndex) return el;
        return {
          ...el,
          fields: el.fields.map((f, i) =>
            i === fIndex ? { ...f, [key]: value } : f
          ),
        };
      }),
    }));
  };

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewCustomize(!viewCustomize)}
      >
        <div className="flex items-center gap-2">
          <h2>🧩 Personalizar formulario (appearance.customize)</h2>
          <span
            className={`section-badge ${
              customizeEnabled ? "active" : "optional"
            }`}
          >
            {customizeEnabled ? "Activo" : "Opcional"}
          </span>
        </div>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewCustomize ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${!viewCustomize ? "hidden-section" : ""}`}
      >
        <div className="flex flex-col gap-3 px-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              className="config-checkbox"
              checked={customizeEnabled}
              onChange={(e) => setCustomizeEnabled(e.target.checked)}
            />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Activar <code>appearance.customize</code>
            </span>
          </label>

          {customizeEnabled && (
            <div className="flex flex-col gap-3">
              {/* Visibility */}
              <div className="sub-card flex flex-col gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  visibility
                </p>
                {VISIBILITY_FLAGS.map(({ key, label }) => (
                  <label
                    key={key}
                    className="flex items-center gap-2 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      className="config-checkbox shrink-0"
                      checked={!!customizeConfig.visibility[key]}
                      onChange={(e) => toggleVisibility(key, e.target.checked)}
                    />
                    <span className="text-xs text-slate-700 dark:text-slate-300">
                      {label}
                    </span>
                  </label>
                ))}
              </div>

              {/* Elements */}
              <div className="sub-card flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    elements ({customizeConfig.elements.length})
                  </p>
                  <button
                    type="button"
                    onClick={addElement}
                    className="flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
                  >
                    <RiAddLine className="size-3.5" /> Agregar método
                  </button>
                </div>

                {customizeConfig.elements.length === 0 && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                    Sin elementos configurados. Haz clic en "Agregar método" para ordenar métodos de pago, personalizar campos o cambiar el texto del botón.
                  </p>
                )}

                {customizeConfig.elements.map((el, elIdx) => (
                  <div
                    key={elIdx}
                    className="p-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-slate-900/50 flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        Elemento #{elIdx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeElement(elIdx)}
                        className="text-red-500 hover:text-red-600 p-1 rounded hover:bg-red-500/10 transition-colors"
                        title="Eliminar elemento"
                      >
                        <RiDeleteBin6Line className="size-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex flex-col gap-1 col-span-2">
                        <label className="field-label">paymentMethod</label>
                        <select
                          value={el.paymentMethod}
                          onChange={(e) =>
                            updateElement(elIdx, "paymentMethod", e.target.value)
                          }
                          className="config-select text-xs py-1.5"
                        >
                          {PAYMENT_METHOD_OPTIONS.map((pm) => (
                            <option key={pm} value={pm}>
                              {pm}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="field-label">order</label>
                        <input
                          type="number"
                          min={1}
                          value={el.order}
                          onChange={(e) =>
                            updateElement(
                              elIdx,
                              "order",
                              e.target.value === "" ? "" : Number(e.target.value)
                            )
                          }
                          className="config-input text-xs py-1.5"
                        />
                      </div>
                    </div>

                    {/* changeButtonText.actionPay */}
                    <div className="flex flex-col gap-1">
                      <label className="field-label">
                        changeButtonText.actionPay{" "}
                        <span className="opacity-60 font-normal">(opc.)</span>
                      </label>
                      <select
                        value={el.actionPay || ""}
                        onChange={(e) =>
                          updateElement(elIdx, "actionPay", e.target.value)
                        }
                        className="config-select text-xs py-1.5"
                      >
                        <option value="">-- Por defecto --</option>
                        {ACTION_PAY_TEXT_OPTIONS.map((txt) => (
                          <option key={txt} value={txt}>
                            {txt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* fields[] */}
                    <div className="flex flex-col gap-2 pt-1 border-t border-black/5 dark:border-white/5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          fields ({el.fields.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => addFieldToElement(elIdx)}
                          className="flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                        >
                          <RiAddLine className="size-3" /> Campo
                        </button>
                      </div>

                      {el.fields.map((f, fIdx) => (
                        <div
                          key={fIdx}
                          className="p-2 rounded-lg bg-black/[0.03] dark:bg-white/[0.04] border border-black/5 dark:border-white/5 flex flex-col gap-2"
                        >
                          <div className="grid grid-cols-12 gap-1.5 items-end">
                            <div className="col-span-6 flex flex-col gap-0.5">
                              <label className="field-label">name</label>
                              <select
                                value={f.name}
                                onChange={(e) =>
                                  updateFieldInElement(
                                    elIdx,
                                    fIdx,
                                    "name",
                                    e.target.value
                                  )
                                }
                                className="config-select text-xs py-1"
                              >
                                {FIELD_NAME_OPTIONS.map((fn) => (
                                  <option key={fn} value={fn}>
                                    {fn}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="col-span-4 flex flex-col gap-0.5">
                              <label className="field-label">order</label>
                              <input
                                type="number"
                                min={1}
                                value={f.order}
                                onChange={(e) =>
                                  updateFieldInElement(
                                    elIdx,
                                    fIdx,
                                    "order",
                                    e.target.value === ""
                                      ? ""
                                      : Number(e.target.value)
                                  )
                                }
                                className="config-input text-xs py-1"
                              />
                            </div>
                            <div className="col-span-2 flex justify-end pb-1">
                              <button
                                type="button"
                                onClick={() =>
                                  removeFieldFromElement(elIdx, fIdx)
                                }
                                className="text-red-500 hover:text-red-600 p-1 rounded hover:bg-red-500/10"
                                title="Eliminar campo"
                              >
                                <RiDeleteBin6Line className="size-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <input
                              type="text"
                              value={f.groupName || ""}
                              onChange={(e) =>
                                updateFieldInElement(
                                  elIdx,
                                  fIdx,
                                  "groupName",
                                  e.target.value
                                )
                              }
                              placeholder="groupName (opc., ej: billing)"
                              className="config-input text-xs py-1 flex-1"
                            />
                            <label className="flex items-center gap-1.5 cursor-pointer select-none shrink-0">
                              <input
                                type="checkbox"
                                className="config-checkbox"
                                checked={f.visible}
                                onChange={(e) =>
                                  updateFieldInElement(
                                    elIdx,
                                    fIdx,
                                    "visible",
                                    e.target.checked
                                  )
                                }
                              />
                              <span className="text-[11px] text-slate-600 dark:text-slate-300">
                                visible
                              </span>
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
