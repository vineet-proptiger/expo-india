window.PROJECT_ID = "3294404";
window.PROJECT_NAME = "Expo India";
window.DEVELOPER_NAME = "DAMAC,Danube And Azizi Developments";
window.CITY_ID = "1";
window.CITY_DISPLAY = "Lucknow";
window.CITY_SLUG = "lucknow";
window.PROJECT_LOCATION = "Lucknow";
window.PROJECT_PRICE = "₹1.8 Cr*";
window.PROJECT_CONFIG = "";
window.PROJECT_STATUS = "New Launch";
window.RERA_NO = "PR1331012601575";

window.SHEET_NAME = "Lucknow";
window.SECRET_KEY = "6c7f9ad8b2a1e0f4d5a8c0b9f6e2a4d190";

window.SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfycbw2MGrCI0lVGZZD049RrqM52ubNIHHZLzuk7mIg9KMVacJREV9sw05jnPMvT5OeNtWt/exec";
window.PROPTIGER_URL = "https://www.proptiger.com/data/v1/entity/enquiry";

window.DOMAIN_NAME = "https://dubai-property-expo-india.com";
window.SITE_URL = window.DOMAIN_NAME;
window.BASE_URL = window.DOMAIN_NAME.replace(/\/+$/, "");

window.CALL_NO = "919718344024";
window.CALL_DISPLAY = "+91 9718344024";
window.WHATSAPP_NO = "919560582493";
window.WHATSAPP_URL = "https://wa.me/" + window.WHATSAPP_NO + "?text=" + encodeURIComponent("Hi, I am interested in " + window.PROJECT_NAME + ". Please share details.");
window._cLink = window.WHATSAPP_URL;

window.GTM_ID = "GTM-575H8R87";

window.GLOBAL_BUTTONS = {
  mobileCall: "Call Now",
  mobileEnquire: "Enquire Now",
  mobileWhatsApp: "WhatsApp"
};

window.applyProjectConfig = function () {
  const waBtn = document.getElementById("mobileStickyWhatsapp");
  if (waBtn && window.WHATSAPP_NO) {
    waBtn.href = window.WHATSAPP_URL || ("https://wa.me/" + window.WHATSAPP_NO + "?text=" + encodeURIComponent("Hi, I am interested in " + window.PROJECT_NAME + ". Please share details."));
    const waLabel = waBtn.querySelector("span");
    if (waLabel && window.GLOBAL_BUTTONS && window.GLOBAL_BUTTONS.mobileWhatsApp) {
      waLabel.textContent = window.GLOBAL_BUTTONS.mobileWhatsApp;
    }
  }

  const callBtn = document.getElementById("mobileStickyCall");
  if (callBtn && window.CALL_NO) {
    callBtn.href = "tel:+" + String(window.CALL_NO).replace(/^\+/, "");
    const callLabel = callBtn.querySelector("span");
    if (callLabel && window.GLOBAL_BUTTONS && window.GLOBAL_BUTTONS.mobileCall) {
      callLabel.textContent = window.GLOBAL_BUTTONS.mobileCall;
    }
  }

  const enquireBtn = document.getElementById("mobileStickyEnquire");
  if (enquireBtn) {
    const enquireLabel = enquireBtn.querySelector("span");
    if (enquireLabel && window.GLOBAL_BUTTONS && window.GLOBAL_BUTTONS.mobileEnquire) {
      enquireLabel.textContent = window.GLOBAL_BUTTONS.mobileEnquire;
    }
  }

  if (typeof window.autoPopulateTrackingForms === "function") {
    window.autoPopulateTrackingForms();
  }
};
