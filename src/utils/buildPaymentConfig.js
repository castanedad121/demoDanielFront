// Recursively removes empty strings and empty nested objects from optional config sections
const pruneEmpty = (obj) => {
  if (Array.isArray(obj)) {
    return obj.map(pruneEmpty).filter((item) => item !== undefined);
  }
  if (obj && typeof obj === "object") {
    const cleaned = {};
    for (const [key, value] of Object.entries(obj)) {
      if (value === "" || value === null || value === undefined) continue;
      if (typeof value === "object") {
        const nested = pruneEmpty(value);
        if (Array.isArray(nested) && nested.length === 0) continue;
        if (!Array.isArray(nested) && Object.keys(nested).length === 0) continue;
        cleaned[key] = nested;
      } else {
        cleaned[key] = value;
      }
    }
    return cleaned;
  }
  return obj;
};

export const resolveAction = (actionForm) => {
  const payActions = window.Izipay?.enums?.payActions || {};
  if (actionForm.register) return payActions.REGISTER || "register";
  if (actionForm.payRegister) return payActions.PAY_REGISTER || "pay_register";
  if (actionForm.payToken) return payActions.PAY_TOKEN || "pay_token";
  if (actionForm.payCardSelector) return "pay_card_selector";
  return payActions.PAY || "pay";
};

export const buildPaymentConfig = ({
  transactionId,
  orderNumber,
  dateTimeTransaction,
  actionForm,
  configCurrency,
  facilitatorCode,
  amount,
  orderOptions,
  arrayMethodPay,
  processType,
  merchantBuyerId,
  cardEnabled,
  cardData,
  cardToken,
  billingData,
  shippingEnabled,
  shippingData,
  lenguageSelect,
  integrationMethod,
  renderOptions,
  urlRedirect,
  urlIpn,
  appearance,
  customThemeEnabled,
  customTheme,
  customizeEnabled,
  customizeConfig,
  customData,
  cardSelectorSignature,
}) => {
  const typeFormEnum = window.Izipay?.enums?.typeForm || {};

  // Order object
  const order = {
    orderNumber: orderNumber || "",
    showAmount: orderOptions.showAmount,
    currency: configCurrency.currency,
    amount,
    ...(orderOptions.installments?.trim() && {
      installments: orderOptions.installments.trim(),
    }),
    ...(orderOptions.deferred !== "" &&
      orderOptions.deferred !== undefined && {
        deferred: Number(orderOptions.deferred),
      }),
    payMethod:
      arrayMethodPay.length > 1
        ? arrayMethodPay.join(",")
        : arrayMethodPay[0] || "all",
    processType,
    merchantBuyerId,
    dateTimeTransaction,
  };

  // Billing object (companyName only if filled)
  const billing = {
    firstName: billingData.firstName,
    lastName: billingData.lastName,
    ...(billingData.email?.trim() && { email: billingData.email.trim() }),
    phoneNumber: billingData.phoneNumber,
    street: billingData.street,
    city: billingData.city,
    state: billingData.state,
    country: billingData.country,
    postalCode: billingData.postalCode,
    documentType: billingData.documentType,
    document: billingData.document,
    ...(billingData.companyName?.trim() && {
      companyName: billingData.companyName.trim(),
    }),
  };

  // Render object
  const render = {
    typeForm: integrationMethod.embebed
      ? typeFormEnum.EMBEDDED || "embedded"
      : integrationMethod.redirect
      ? typeFormEnum.REDIRECT || "redirect"
      : typeFormEnum.POP_UP || "pop-up",
    ...(integrationMethod.embebed && {
      container: renderOptions.container?.trim() || "#iframe-payment",
    }),
    showButtonProcessForm: renderOptions.showButtonProcessForm,
    ...(integrationMethod.redirect && {
      redirectUrls: {
        onSuccess: renderOptions.redirectUrls.onSuccess,
        onError: renderOptions.redirectUrls.onError,
        onCancel: renderOptions.redirectUrls.onCancel,
      },
    }),
  };

  // Appearance object
  const supportedStyleInputs = new Set(["normal", "compact"]);
  const normalizedStyleInput = appearance.styleInput?.trim();
  const appearanceObj = {
    ...(supportedStyleInputs.has(normalizedStyleInput) && {
      styleInput: normalizedStyleInput,
    }),
    ...(appearance.logo?.trim() && { logo: appearance.logo.trim() }),
    theme: appearance.theme,
  };

  if (customThemeEnabled) {
    const cleanedColors = pruneEmpty(customTheme.colors);
    appearanceObj.customTheme = {
      ...(customTheme.name?.trim() && { name: customTheme.name.trim() }),
      ...(customTheme.font?.trim() && { font: customTheme.font.trim() }),
      isModeAdvance: Boolean(customTheme.isModeAdvance),
      ...(Object.keys(cleanedColors).length > 0 && { colors: cleanedColors }),
    };
  }

  if (customizeEnabled) {
    const elements = (customizeConfig.elements || []).map((el) => {
      const formattedEl = {
        paymentMethod: el.paymentMethod,
        ...(el.order !== "" &&
          el.order !== undefined && { order: Number(el.order) }),
      };

      if (el.fields && el.fields.length > 0) {
        formattedEl.fields = el.fields.map((f) => ({
          name: f.name,
          ...(f.order !== "" &&
            f.order !== undefined && { order: Number(f.order) }),
          visible: Boolean(f.visible),
          ...(f.groupName?.trim() && { groupName: f.groupName.trim() }),
        }));
      }

      if (el.actionPay?.trim()) {
        formattedEl.changeButtonText = {
          actionPay: el.actionPay.trim(),
        };
      }

      return formattedEl;
    });

    appearanceObj.customize = {
      visibility: { ...customizeConfig.visibility },
      ...(elements.length > 0 && { elements }),
    };
  }

  // Optional card RSA object
  const cleanedCard = cardEnabled ? pruneEmpty(cardData) : {};

  // Optional shipping object
  const cleanedShipping = shippingEnabled ? pruneEmpty(shippingData) : {};

  // Populated customFields (max 10)
  const populatedCustomFields = Object.entries(customData)
    .filter(([, value]) => value && value.trim() !== "")
    .slice(0, 10)
    .map(([name, value]) => ({
      name,
      value: value.trim(),
    }));

  const paymentConfig = {
    transactionId: transactionId || "",
    action: resolveAction(actionForm),
    merchantCode: configCurrency.merchantCode,
    ...(facilitatorCode?.trim() && {
      facilitatorCode: facilitatorCode.trim(),
    }),
    order,
    ...(Object.keys(cleanedCard).length > 0 && { card: cleanedCard }),
    token: {
      cardToken,
    },
    billing,
    ...(Object.keys(cleanedShipping).length > 0 && {
      shipping: cleanedShipping,
    }),
    language: {
      init: lenguageSelect.init,
      showControlMultiLang: lenguageSelect.control,
    },
    render,
    ...((integrationMethod.redirect || urlRedirect?.trim()) &&
      urlRedirect?.trim() && {
        urlRedirect: urlRedirect.trim(),
      }),
    ...(urlIpn?.trim() && { urlIPN: urlIpn.trim() }),
    appearance: appearanceObj,
    ...(populatedCustomFields.length > 0 && {
      customFields: populatedCustomFields,
    }),
    ...(actionForm.payCardSelector && {
      cardSelector: {
        signature: cardSelectorSignature || "",
      },
    }),
  };

  return paymentConfig;
};
