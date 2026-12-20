export interface PolicySectionData {
  title: string;
  lastUpdated: string;
  summary: string;
  sections: { heading: string; content: string[] }[];
}

export const TERMS_CONDITIONS: PolicySectionData = {
  "title": "Terms & Conditions",
  "summary": "What is included in your order, what we need from you, and the format of your final CV.",
  "sections": [
    {
      "heading": "1. Orders and scope",
      "content": [
        "Before work begins, we confirm the selected service, template, total price, advance, remaining balance and estimated timeline in writing on WhatsApp. Work starts after we receive the agreed advance and the information needed to prepare your CV.",
        "Your order includes only the services confirmed in writing.",
        "The first complete watermarked preview is normally sent within 24–36 hours after we receive the agreed advance and all required CV details. See Payment, Refund & Revisions for the full delivery process."
      ]
    },
    {
      "heading": "2. Your information and approval",
      "content": [
        "Please provide accurate contact details, qualifications, employment dates and other CV information. Check all details in the preview before approving it."
      ]
    },
    {
      "heading": "3. Final file format",
      "content": [
        "We deliver the final CV as a print-ready PDF only. PDF preserves the approved layout, fonts and spacing across devices and in print. Editable Word (.docx) files, Canva edit links and other source files are not included."
      ]
    },
    {
      "heading": "4. No hiring guarantee",
      "content": [
        "We improve the wording and presentation of your CV. We do not guarantee interviews, job offers or selection."
      ]
    },
    {
      "heading": "5. Orders already confirmed",
      "content": [
        "These terms apply to new orders. The written terms and deliverables already agreed for earlier orders do not change."
      ]
    }
  ],
  "lastUpdated": "December 2026"
};

export const PRIVACY_POLICY: PolicySectionData = {
  "title": "Privacy Policy",
  "summary": "How we use your details to prepare and deliver your CV.",
  "sections": [
    {
      "heading": "1. Information we use",
      "content": [
        "We use the contact, career, education and order information you provide to prepare your CV, communicate about your order, make corrections and deliver your files.",
        "We do not sell your information or share it for unauthorised marketing."
      ]
    },
    {
      "heading": "2. Drafts and deletion",
      "content": [
        "We retain working drafts for up to 30 days after final delivery to help with corrections or file recovery. You can request deletion of working drafts through our official WhatsApp support."
      ]
    },
    {
      "heading": "3. Privacy questions",
      "content": [
        "For privacy questions, contact Mr Aryan Service on WhatsApp at +91 74978 36378."
      ]
    }
  ],
  "lastUpdated": "December 2026"
};

export const REFUND_POLICY: PolicySectionData = {
  "title": "Payment, Refund & Revisions",
  "summary": "Review every page before paying the balance. Receive the final PDF after approval and full payment.",
  "sections": [
    {
      "heading": "1. Payment and delivery",
      "content": [
        "We confirm the total price, advance, remaining balance and estimated timeline on WhatsApp before starting.",
        "The first complete, watermarked preview is normally sent within 24–36 hours after we receive the agreed advance and all required CV details. If a power outage, server issue or computer problem causes a delay, we will share a revised estimate on WhatsApp.",
        "You can review every page before paying the balance. After you approve the preview and we receive the remaining payment, we send the final print-ready PDF without a watermark."
      ]
    },
    {
      "heading": "2. Revisions",
      "content": [
        "You can request corrections within 36 hours of receiving the first complete preview. Corrections requested in that window are free if they are within the agreed scope.",
        "If a new template, job target or separate version is outside your original order, we will confirm any extra work and charges in writing before starting it."
      ]
    },
    {
      "heading": "3. Cancellation and refunds",
      "content": [
        "You may request cancellation on WhatsApp within two hours of placing your order, provided custom drafting has not begun.",
        "If drafting has started, an agreed service was not delivered, or there is a delivery issue, contact us with your order details. We will review the order and explain the next steps in writing. This policy does not limit your applicable consumer rights."
      ]
    }
  ],
  "lastUpdated": "December 2026"
};

export const HINDI_POLICIES: Record<'terms' | 'privacy' | 'refund', PolicySectionData> = {
  "terms": {
    "title": "नियम और शर्तें",
    "summary": "आपके ऑर्डर में क्या शामिल है, हमें कौन-सी जानकारी चाहिए और अंतिम सीवी किस फ़ॉर्मैट में मिलेगा।",
    "sections": [
      {
        "heading": "1. ऑर्डर और सेवा का दायरा",
        "content": [
          "काम शुरू करने से पहले चुनी हुई सेवा, टेम्पलेट, कुल कीमत, अग्रिम भुगतान, बाकी रकम और अनुमानित समय की पुष्टि WhatsApp पर लिखित में करेंगे। तय अग्रिम भुगतान और सीवी की ज़रूरी जानकारी मिलने पर काम शुरू होगा।",
          "ऑर्डर में सिर्फ़ लिखित रूप से तय सेवाएँ शामिल हैं।",
          "अग्रिम भुगतान और पूरी जानकारी मिलने के बाद पहला पूरा वॉटरमार्क वाला प्रीव्यू आम तौर पर 24–36 घंटे में भेजा जाता है। पूरी जानकारी के लिए ‘भुगतान, रिफंड और सुधार’ पढ़ें।"
        ]
      },
      {
        "heading": "2. आपकी जानकारी और मंज़ूरी",
        "content": [
          "कृपया संपर्क विवरण, योग्यता, नौकरी की तारीखें और बाकी जानकारी सही दें। मंज़ूरी देने से पहले प्रीव्यू में सभी विवरण जाँच लें।"
        ]
      },
      {
        "heading": "3. अंतिम फ़ाइल का फ़ॉर्मैट",
        "content": [
          "अंतिम सीवी सिर्फ़ प्रिंट के लिए तैयार PDF में मिलेगा। स्क्रीन और प्रिंट में आपका मंज़ूर किया हुआ लेआउट, फ़ॉन्ट और स्पेसिंग वैसी ही रहती है। एडिट करने योग्य Word (.docx), Canva एडिट लिंक और अन्य सोर्स फ़ाइलें शामिल नहीं हैं।"
        ]
      },
      {
        "heading": "4. नौकरी की गारंटी नहीं",
        "content": [
          "हम आपके सीवी की भाषा और प्रस्तुति बेहतर करते हैं। इंटरव्यू, नौकरी के ऑफ़र या चयन की गारंटी नहीं देते।"
        ]
      },
      {
        "heading": "5. पहले से तय ऑर्डर",
        "content": [
          "ये शर्तें नए ऑर्डर पर लागू हैं। पुराने ऑर्डर के लिए लिखित रूप से तय शर्तें और फ़ाइलें नहीं बदलेंगी।"
        ]
      }
    ],
    "lastUpdated": "दिसंबर 2026"
  },
  "privacy": {
    "title": "गोपनीयता नीति",
    "summary": "सीवी बनाने और भेजने के लिए हम आपकी जानकारी का कैसे इस्तेमाल करते हैं।",
    "sections": [
      {
        "heading": "1. जानकारी का इस्तेमाल",
        "content": [
          "आपके दिए संपर्क विवरण, काम, पढ़ाई और ऑर्डर की जानकारी का इस्तेमाल सीवी बनाने, ऑर्डर के बारे में बात करने, सुधार करने और फ़ाइलें भेजने के लिए होता है।",
          "हम आपकी जानकारी न बेचते हैं, न बिना अनुमति मार्केटिंग के लिए साझा करते हैं।"
        ]
      },
      {
        "heading": "2. ड्राफ़्ट और हटाने का अनुरोध",
        "content": [
          "सुधार या खोई हुई फ़ाइल वापस पाने में मदद के लिए हम अंतिम डिलीवरी के बाद ड्राफ़्ट 30 दिन तक रखते हैं। ड्राफ़्ट हटवाने के लिए हमारे आधिकारिक WhatsApp पर अनुरोध कर सकते हैं।"
        ]
      },
      {
        "heading": "3. गोपनीयता से जुड़े सवाल",
        "content": [
          "गोपनीयता से जुड़े सवालों के लिए MR Aryan Service के WhatsApp +91 74978 36378 पर संपर्क करें।"
        ]
      }
    ],
    "lastUpdated": "दिसंबर 2026"
  },
  "refund": {
    "title": "भुगतान, रिफंड और सुधार",
    "summary": "बाकी भुगतान से पहले सभी पेज देखें। मंज़ूरी और पूरा भुगतान मिलने पर अंतिम PDF पाएँ।",
    "sections": [
      {
        "heading": "1. भुगतान और डिलीवरी",
        "content": [
          "काम शुरू करने से पहले कुल कीमत, अग्रिम भुगतान, बाकी रकम और अनुमानित समय की पुष्टि WhatsApp पर करेंगे।",
          "तय अग्रिम भुगतान और सीवी की पूरी जानकारी मिलने के बाद पहला पूरा वॉटरमार्क वाला प्रीव्यू आम तौर पर 24–36 घंटे में भेजा जाता है। बिजली, सर्वर या कंप्यूटर की दिक्कत से देरी होने पर WhatsApp पर नया अनुमानित समय बताएँगे।",
          "बाकी भुगतान से पहले आप सभी पेज देख सकते हैं। आपकी मंज़ूरी और बाकी भुगतान मिलने पर बिना वॉटरमार्क वाला प्रिंट के लिए तैयार PDF भेजेंगे।"
        ]
      },
      {
        "heading": "2. सुधार",
        "content": [
          "पहला पूरा प्रीव्यू मिलने के बाद 36 घंटे के अंदर सुधार माँग सकते हैं। इस समय में माँगे गए और तय काम के दायरे में आने वाले सुधारों का अलग शुल्क नहीं लगेगा।",
          "अगर नया टेम्पलेट, नया नौकरी लक्ष्य या अलग वर्ज़न मूल ऑर्डर में शामिल नहीं है, तो उसका अतिरिक्त काम और शुल्क शुरू करने से पहले लिखित में तय करेंगे।"
        ]
      },
      {
        "heading": "3. रद्द करना और रिफंड",
        "content": [
          "ऑर्डर देने के दो घंटे के अंदर WhatsApp पर रद्द करने का अनुरोध कर सकते हैं, बशर्ते आपके सीवी का ड्राफ़्ट बनाना शुरू न हुआ हो।",
          "अगर ड्राफ़्ट बनाना शुरू हो चुका है, तय सेवा नहीं मिली या डिलीवरी में दिक्कत है, तो ऑर्डर की जानकारी के साथ हमसे संपर्क करें। हम ऑर्डर देखकर अगला कदम लिखित में बताएँगे। यह नीति आपके लागू उपभोक्ता अधिकारों को सीमित नहीं करती।"
        ]
      }
    ],
    "lastUpdated": "दिसंबर 2026"
  }
};
