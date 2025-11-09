// Verb table data for study and practice.
// Uniform structure: each verb has two columns (singular/plural).
// In NOR there is no singular/plural distinction for the object, the form is duplicated.

export const PRONOUNS_NOR = ["Ni", "Zu", "Bera", "Gu", "Zuek", "Haiek"];
export const PRONOUNS_NORK = ["Nik", "Zuk", "Berak / Hurak", "Guk", "Zuek", "Haiek"];

// NOR Present tense
export const NOR_ORAINALDIA = {
  titleKey: "nor.orainaldia.title",
  verbs: [
    { name: "Izan", forms: { Ni: "naiz", Zu: "zara", Bera: "da", Gu: "gara", Zuek: "zarete", Haiek: "dira" } },
    { name: "Egon", forms: { Ni: "nago", Zu: "zaude", Bera: "dago", Gu: "gaude", Zuek: "zaudete", Haiek: "daude" } },
    { name: "Joan", forms: { Ni: "noa", Zu: "zoaz", Bera: "doa", Gu: "goaz", Zuek: "zoazte", Haiek: "doaz" } },
    { name: "Etorri", forms: { Ni: "nator", Zu: "zatoz", Bera: "dator", Gu: "gatoz", Zuek: "zatozte", Haiek: "datoz" } },
    { name: "Ibili", forms: { Ni: "nabil", Zu: "zabiltza", Bera: "dabil", Gu: "gabiltza", Zuek: "zabiltzate", Haiek: "dabiltza" } }
  ]
};

// NOR Past tense
export const NOR_LEHENALDIA = {
  titleKey: "nor.lehenaldia.title",
  verbs: [
    { name: "Izan", forms: { Ni: "nintzen", Zu: "zinen", Bera: "zen", Gu: "ginen", Zuek: "zineten", Haiek: "ziren" } },
    { name: "Egon", forms: { Ni: "nengoen", Zu: "zeunden", Bera: "zegoen", Gu: "geunden", Zuek: "zeundeten", Haiek: "zeuden" } },
    { name: "Joan", forms: { Ni: "nindoan", Zu: "zindoazen", Bera: "zihoan", Gu: "gindoazen", Zuek: "zindoazten", Haiek: "zihoazen" } },
    { name: "Etorri", forms: { Ni: "nentorren", Zu: "zentozen", Bera: "zetorren", Gu: "gentozen", Zuek: "zentozten", Haiek: "zetozen" } },
    { name: "Ibili", forms: { Ni: "nenbilen", Zu: "zenbiltzan", Bera: "zebilen", Gu: "genbiltzan", Zuek: "zenbiltzaten", Haiek: "zebiltzan" } }
  ]
};

// NORK Present tense (Ukan, Eduki, Jakin)
export const NORK_ORAINALDIA_UKAN_EDUKI_JAKIN = {
  titleKey: "nork.orainaldia.ukan_eduki_jakin.title",
  verbs: [
    { name: "Ukan", forms: { "Nik": { singular: "dut", plural: "ditut" }, "Zuk": { singular: "duzu", plural: "dituzu" }, "Berak / Hurak": { singular: "du", plural: "ditu" }, "Guk": { singular: "dugu", plural: "ditugu" }, "Zuek": { singular: "duzue", plural: "dituzue" }, "Haiek": { singular: "dute", plural: "dituzte" } } },
    { name: "Eduki", forms: { "Nik": { singular: "daukat", plural: "dauzkat" }, "Zuk": { singular: "daukazu", plural: "dauzkazu" }, "Berak / Hurak": { singular: "dauka", plural: "dauzka" }, "Guk": { singular: "daukagu", plural: "dauzkagu" }, "Zuek": { singular: "daukazue", plural: "dauzkazue" }, "Haiek": { singular: "daukate", plural: "dauzkate" } } },
    { name: "Jakin", forms: { "Nik": { singular: "dakit", plural: "dakizkit" }, "Zuk": { singular: "dakizu", plural: "dakizkizu" }, "Berak / Hurak": { singular: "daki", plural: "dakizki" }, "Guk": { singular: "dakigu", plural: "dakizkigu" }, "Zuek": { singular: "dakizue", plural: "dakizkizue" }, "Haiek": { singular: "dakite", plural: "dakizkite" } } }
  ]
};

// NORK Present tense (Ekarri, Eraman)
export const NORK_ORAINALDIA_EKARRI_ERAMAN = {
  titleKey: "nork.orainaldia.ekarri_eraman.title",
  verbs: [
    { name: "Ekarri", forms: { "Nik": { singular: "dakart", plural: "dakartzat" }, "Zuk": { singular: "dakarzu", plural: "dakartzazu" }, "Berak / Hurak": { singular: "dakar", plural: "dakartza" }, "Guk": { singular: "dakargu", plural: "dakartzagu" }, "Zuek": { singular: "dakarzue", plural: "dakartzazue" }, "Haiek": { singular: "dakarte", plural: "dakartzate" } } },
    { name: "Eraman", forms: { "Nik": { singular: "daramat", plural: "daramatzat" }, "Zuk": { singular: "daramazu", plural: "daramatzazu" }, "Berak / Hurak": { singular: "darama", plural: "daramatza" }, "Guk": { singular: "daramagu", plural: "daramatzagu" }, "Zuek": { singular: "daramazue", plural: "daramatzazue" }, "Haiek": { singular: "daramate", plural: "daramatzate" } } }
  ]
};

// NORK Past tense (Ukan, Eduki, Jakin)
export const NORK_LEHENALDIA_UKAN_EDUKI_JAKIN = {
  titleKey: "nork.lehenaldia.ukan_eduki_jakin.title",
  verbs: [
    { name: "Ukan", forms: { "Nik": { singular: "nuen", plural: "nituen" }, "Zuk": { singular: "zenuen", plural: "zenituen" }, "Berak / Hurak": { singular: "zuen", plural: "zituen" }, "Guk": { singular: "genuen", plural: "genituen" }, "Zuek": { singular: "zenuten", plural: "zenituzten" }, "Haiek": { singular: "zuten", plural: "zituzten" } } },
    { name: "Eduki", forms: { "Nik": { singular: "neukan", plural: "neuzkan" }, "Zuk": { singular: "zeneukan", plural: "zeneuzkan" }, "Berak / Hurak": { singular: "zeukan", plural: "zeuzkan" }, "Guk": { singular: "geneukan", plural: "geneuzkan" }, "Zuek": { singular: "zeneukaten", plural: "zeneuzkaten" }, "Haiek": { singular: "zeukaten", plural: "zeuzkaten" } } },
    { name: "Jakin", forms: { "Nik": { singular: "nekien", plural: "nekizkien" }, "Zuk": { singular: "zenekien", plural: "zenekizkien" }, "Berak / Hurak": { singular: "zekien", plural: "zekizkien" }, "Guk": { singular: "genekien", plural: "genekizkien" }, "Zuek": { singular: "zenekiten", plural: "zenekizkiten" }, "Haiek": { singular: "zekiten", plural: "zekizkiten" } } }
  ]
};

// NORK Past tense (Ekarri, Eraman)
export const NORK_LEHENALDIA_EKARRI_ERAMAN = {
  titleKey: "nork.lehenaldia.ekarri_eraman.title",
  verbs: [
    { name: "Ekarri", forms: { "Nik": { singular: "nekarren", plural: "nekartzan" }, "Zuk": { singular: "zenekarren", plural: "zenekartzan" }, "Berak / Hurak": { singular: "zekarren", plural: "zekartzan" }, "Guk": { singular: "genekarren", plural: "genekartzan" }, "Zuek": { singular: "zenekarten", plural: "zenekartzaten" }, "Haiek": { singular: "zekarten", plural: "zekartzaten" } } },
    { name: "Eraman", forms: { "Nik": { singular: "neraman", plural: "neramatzan" }, "Zuk": { singular: "zeneraman", plural: "zeneramatzan" }, "Berak / Hurak": { singular: "zeraman", plural: "zeramatzan" }, "Guk": { singular: "generaman", plural: "generamatzan" }, "Zuek": { singular: "zeneramaten", plural: "zeneramatzaten" }, "Haiek": { singular: "zeramaten", plural: "zeramatzaten" } } }
  ]
};

// NOR helper transform to uniform structure with duplicated singular/plural.
export function expandNorData(dataset) {
  return {
    ...dataset,
    verbs: dataset.verbs.map(v => ({
      name: v.name,
      forms: Object.fromEntries(PRONOUNS_NOR.map(p => [p, { singular: v.forms[p], plural: v.forms[p] }]))
    }))
  };
}
