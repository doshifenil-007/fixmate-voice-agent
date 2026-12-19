export const LOCALES = {
  "en-IN": {
    start: "Hi! Tell me what's broken or not working in your hostel.",
    location:
      "Where exactly is the issue? Say your room number or a common area.",
    detail: "Can you describe the problem in a little more detail?",
    access:
      "When can someone access the area? For example, after 4 PM, anytime, or contact me first.",
    confirm:
      "Please review the request. Say confirm to create the ticket, or say change location, change issue or change access.",
    saved:
      "Your ticket has been created on this device. Share it with your warden when you're ready.",
    retry: "I didn't get that. Please try again.",
    cancel: "I discarded the draft. Tell me about a new maintenance problem.",
    issue: "What should the corrected issue say?",
    editLocation: "What is the correct location?",
    editAccess: "When is access possible?",
  },
  "hi-IN": {
    start: "नमस्ते! हॉस्टल में क्या खराब है?",
    location: "समस्या कहाँ है? कमरा नंबर या जगह बताइए।",
    detail: "समस्या के बारे में थोड़ा विस्तार से बताइए।",
    access: "मरम्मत के लिए कब आ सकते हैं?",
    confirm:
      "टिकट की जानकारी देखिए। बनाने के लिए कन्फर्म बोलिए, या नीचे सुधार करें।",
    saved: "टिकट इस डिवाइस पर बन गया है। इसे वार्डन के साथ शेयर करें।",
    retry: "समझ नहीं आया। फिर से बोलिए।",
    cancel: "ड्राफ्ट हटा दिया। नई समस्या बताइए।",
    issue: "सही समस्या बताइए।",
    editLocation: "सही जगह बताइए।",
    editAccess: "कब आ सकते हैं?",
  },
  "gu-IN": {
    start: "નમસ્તે! હોસ્ટેલમાં શું ખરાબ છે?",
    location: "સમસ્યા ક્યાં છે? રૂમ નંબર અથવા જગ્યા કહો.",
    detail: "સમસ્યા વિશે થોડું વધારે કહો.",
    access: "રિપેર કરવા ક્યારે આવી શકે?",
    confirm:
      "ટિકિટની માહિતી જુઓ. બનાવવા માટે કન્ફર્મ કહો, અથવા નીચે સુધારો કરો.",
    saved: "ટિકિટ આ ઉપકરણમાં બની ગઈ છે. વોર્ડન સાથે શેર કરો.",
    retry: "સમજાયું નહીં. ફરી કહો.",
    cancel: "ડ્રાફ્ટ કાઢી નાખ્યો. નવી સમસ્યા કહો.",
    issue: "સાચી સમસ્યા જણાવો.",
    editLocation: "સાચું સ્થાન જણાવો.",
    editAccess: "ક્યારે આવી શકે?",
  },
};
export const fresh = () => ({
  step: "issue",
  draft: { issue: "", location: "", access: "" },
  edit: null,
});
const clean = (s) =>
  String(s ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 500);
export function normalize(s) {
  return clean(s)
    .toLowerCase()
    .replace(/[०-९]/g, (c) => String(c.charCodeAt(0) - 0x966))
    .replace(/[૦-૯]/g, (c) => String(c.charCodeAt(0) - 0xae6));
}
export function classify(issue) {
  const t = normalize(issue);
  if (
    /sparks?|smok(e|ing)|burning|electric shock|fire|flood|gas leak|चिंगारी|धुआं|आग|ધુમાડો|આગ|ચિંગારી/.test(
      t,
    )
  )
    return { category: "Safety concern", priority: "Urgent" };
  if (
    /(^|\W)(fan|light|bulb|socket|switch|electric|power|plug|ac|geyser)(\W|$)|पंख|बिजली|लाइट|પંખ|લાઇટ|વીજ/.test(
      t,
    )
  )
    return { category: "Electrical", priority: "Normal" };
  if (
    /water|leak|tap|toilet|flush|drain|pipe|bathroom|पानी|नल|पानी|પાણી|નળ|લીક/.test(
      t,
    )
  )
    return {
      category: "Plumbing",
      priority: /no water|overflow|burst|पानी नहीं|પાણી નથી/.test(t)
        ? "High"
        : "Normal",
    };
  if (/wifi|wi-fi|internet|network|इंटरनेट|વાઇફાઇ|ઇન્ટરનેટ/.test(t))
    return { category: "Network", priority: "Normal" };
  if (/bed|door|lock|window|chair|table|furniture|दरवाजा|બારણ|દરવાજ/.test(t))
    return {
      category: "Furniture / access",
      priority: /locked out|cannot lock/.test(t) ? "High" : "Normal",
    };
  if (/clean|garbage|waste|smell|pest|cockroach|गंद|कचरा|કચરો|ગંદ/.test(t))
    return { category: "Cleaning", priority: "Normal" };
  return { category: "Other", priority: "Normal" };
}
export function extractLocation(t) {
  const n = normalize(t);
  const m = n.match(
    /(?:room|rm\.?|कमरा|रूम|રૂમ)\s*(?:number|no\.?|नंबर|નંબર)?\s*([a-z]?\d{1,4}[a-z]?)(?!\d)/i,
  );
  if (m) return "Room " + m[1].toUpperCase();
  return "";
}
export function fullPrompt(state, locale = "en-IN") {
  const p = LOCALES[locale] || LOCALES["en-IN"];
  if (state.step === "issue") return p.start;
  if (state.step === "location") return p.location;
  if (state.step === "detail") return p.detail;
  if (state.step === "access") return p.access;
  if (state.step === "confirm") {
    const d = state.draft;
    const summary =
      locale === "hi-IN"
        ? `समस्या: ${d.issue}। स्थान: ${d.location}। समय: ${d.access}।`
        : locale === "gu-IN"
          ? `સમસ્યા: ${d.issue}। સ્થાન: ${d.location}। સમય: ${d.access}।`
          : `Issue: ${d.issue}. Location: ${d.location}. Access: ${d.access}.`;
    return summary + " " + p.confirm;
  }
  return p.saved;
}
const confirmRE =
  /^(yes|yes please|confirm|okay|ok|create( the)? ticket|submit|confirmed|haan|ha|हाँ|हां|कन्फर्म|कंफर्म|હા|કન્ફર્મ)[.!\s]*$/i;
const cancelRE =
  /^(cancel|discard|start over|reset|रद्द|કાઢી નાખો|રદ)[.!\s]*$/i;
export function edit(state, field, locale = "en-IN") {
  if (!["issue", "location", "access"].includes(field))
    return { state, reply: fullPrompt(state, locale) };
  const p = LOCALES[locale] || LOCALES["en-IN"];
  return {
    state: { ...state, step: field, edit: field },
    reply:
      p[
        field === "issue"
          ? "issue"
          : field === "location"
            ? "editLocation"
            : "editAccess"
      ],
  };
}
export function advance(previous, raw, locale = "en-IN") {
  const p = LOCALES[locale] || LOCALES["en-IN"],
    t = clean(raw),
    n = normalize(t);
  let s = { ...previous, draft: { ...previous.draft } };
  if (!t) return { state: s, reply: p.retry };
  if (cancelRE.test(n)) return { state: fresh(), reply: p.cancel };
  if (s.step === "done") return { state: s, reply: p.saved };
  if (s.step === "confirm") {
    if (confirmRE.test(n)) {
      return {
        state: { ...s, step: "done" },
        reply: p.saved,
        completed: { ...s.draft, ...classify(s.draft.issue) },
      };
    }
    const field = n.match(
      /^(?:change|edit|correct)(?: the)? (issue|location|access)\b/,
    );
    if (field) return edit(s, field[1], locale);
    return { state: s, reply: fullPrompt(s, locale) };
  }
  if (s.edit) {
    if (s.edit === "location") s.draft.location = extractLocation(t) || t;
    else s.draft[s.edit] = t;
    s.edit = null;
    s.step = "confirm";
    return { state: s, reply: fullPrompt(s, locale) };
  }
  if (s.step === "issue") {
    s.draft.issue = t;
    s.draft.location = extractLocation(t);
    if (t.split(/\s+/).length < 3 && !s.draft.location) s.step = "detail";
    else s.step = s.draft.location ? "access" : "location";
  } else if (s.step === "detail") {
    s.draft.issue = s.draft.issue + ". " + t;
    s.draft.location = extractLocation(t) || s.draft.location;
    s.step = s.draft.location ? "access" : "location";
  } else if (s.step === "location") {
    s.draft.location = extractLocation(t) || t;
    s.step = "access";
  } else if (s.step === "access") {
    s.draft.access = t;
    s.step = "confirm";
  }
  return { state: s, reply: fullPrompt(s, locale) };
}
export function formatTicket(t) {
  return [
    "Hostel maintenance request — " + t.id,
    "Issue: " + t.issue,
    "Location: " + t.location,
    "Category: " + t.category,
    "Priority: " + t.priority,
    "Access: " + t.access,
    "Created: " + new Date(t.createdAt).toLocaleString(),
    "Status: Prepared — please arrange assistance.",
  ].join("\n");
}
