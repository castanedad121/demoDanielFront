import creditCardIcon from "../assets/creditcard.svg";
import qrIcon from "../assets/qrcode.svg";
import applePayIcon from "../assets/apple_pay.svg";
import yapeIcon from "../assets/icon-mini-yape.svg";
import milesIcon from "../assets/Miles.png";
import ibkAppIcon from "../assets/plin-interbank-dark.svg";
import { RiArrowDownSLine } from "react-icons/ri";

export const PaymentMethods = ({
  methodPay,
  setMethodPay,
  viewPaymentMethods,
  setViewPaymentMethods,
}) => {
  const areAllMethodsSelected = (methods) => {
    return Object.entries(methods)
      .filter(([key]) => key !== "all")
      .every(([_, value]) => value[0]);
  };

  const getEnumValue = (key) => {
    const m = window.Izipay?.enums?.showMethods || {};
    const map = {
      all: m.ALL || "all",
      card: m.CARD || "CARD",
      qr: m.QR || "QR",
      apple_pay: m.APPLE_PAY || "APPLE_PAY",
      yape: m.YAPE || "YAPE_CODE",
      ibk_app: m.IBK_APP || "PAGO_PUSH",
      miles: m.MILES || "MILES",
    };
    return map[key];
  };

  const handleMethodPay = (methodPaySelect) => {
    setMethodPay((prev) => {
      let updatedMethods;

      if (methodPaySelect === "all") {
        const allSelected = !prev.all[0];
        updatedMethods = {
          all: [allSelected, getEnumValue("all")],
          card: [allSelected, getEnumValue("card")],
          qr: [allSelected, getEnumValue("qr")],
          apple_pay: [allSelected, getEnumValue("apple_pay")],
          yape: [allSelected, getEnumValue("yape")],
          ibk_app: [allSelected, getEnumValue("ibk_app")],
          miles: [allSelected, getEnumValue("miles")],
        };
      } else {
        const methodSelected = !prev[methodPaySelect][0];

        updatedMethods = {
          ...prev,
          [methodPaySelect]: [methodSelected, getEnumValue(methodPaySelect)],
        };

        updatedMethods.all = [
          areAllMethodsSelected(updatedMethods),
          getEnumValue("all"),
        ];
      }

      return updatedMethods;
    });
  };

  const methods = [
    { id: "card", label: "Tarjeta", code: "CARD", icon: creditCardIcon, imgClass: "h-7" },
    { id: "qr", label: "QR", code: "QR", icon: qrIcon, imgClass: "h-7" },
    { id: "yape", label: "Yape", code: getEnumValue("yape"), icon: yapeIcon, imgClass: "h-6" },
    { id: "ibk_app", label: "Pago Push / Plin", code: getEnumValue("ibk_app"), icon: ibkAppIcon, imgClass: "h-7" },
    { id: "apple_pay", label: "Apple Pay", code: "APPLE_PAY", icon: applePayIcon, imgClass: "h-12" },
    { id: "miles", label: "Millas", code: getEnumValue("miles"), icon: milesIcon, imgClass: "h-7" },
  ];

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewPaymentMethods(!viewPaymentMethods)}
      >
        <h2>💳 Métodos de pago (payMethod)</h2>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewPaymentMethods ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${
          !viewPaymentMethods ? "hidden-section" : ""
        }`}
      >
        <div className="flex items-center gap-2 px-1 mb-3">
          <input
            id="all"
            type="checkbox"
            className="config-checkbox"
            checked={methodPay.all[0]}
            onChange={(e) => handleMethodPay(e.currentTarget.id)}
          />
          <label
            htmlFor="all"
            className="text-sm text-slate-600 dark:text-gray-400 font-medium cursor-pointer"
          >
            Seleccionar todos (<code>all</code>)
          </label>
        </div>
        <div className="flex flex-wrap gap-2 px-1 justify-center">
          {methods.map((m) => (
            <div
              key={m.id}
              id={m.id}
              className={`method-card ${
                methodPay[m.id][0] ? "active" : "inactive"
              }`}
              onClick={(e) => handleMethodPay(e.currentTarget.id)}
              title={`payMethod: ${m.code}`}
            >
              <div className="flex items-center justify-center h-8 overflow-hidden">
                <img src={m.icon} className={m.imgClass} alt={m.label} />
              </div>
              <p>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
