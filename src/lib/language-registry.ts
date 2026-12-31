export type RegistryLanguage = {
  tag: string;
  name: string;
  nativeName: string;
  script: string;
  direction: "LTR" | "RTL";
};

// A practical starter registry using BCP 47 tags. It is intentionally extensible:
// language coverage grows through data, not hard-coded UI branches.
const rows: Array<[string, string, string, string, "LTR" | "RTL"]> = [
  ["af","Afrikaans","Afrikaans","Latn","LTR"],["am","Amharic","አማርኛ","Ethi","LTR"],["ar","Arabic","العربية","Arab","RTL"],
  ["az","Azerbaijani","Azərbaycanca","Latn","LTR"],["be","Belarusian","Беларуская","Cyrl","LTR"],["bg","Bulgarian","Български","Cyrl","LTR"],
  ["bn","Bengali","বাংলা","Beng","LTR"],["bs","Bosnian","Bosanski","Latn","LTR"],["ca","Catalan","Català","Latn","LTR"],
  ["ceb","Cebuano","Cebuano","Latn","LTR"],["co","Corsican","Corsu","Latn","LTR"],["cs","Czech","Čeština","Latn","LTR"],
  ["cy","Welsh","Cymraeg","Latn","LTR"],["da","Danish","Dansk","Latn","LTR"],["de","German","Deutsch","Latn","LTR"],
  ["dv","Dhivehi","ދިވެހި","Thaa","RTL"],["el","Greek","Ελληνικά","Grek","LTR"],["en","English","English","Latn","LTR"],
  ["eo","Esperanto","Esperanto","Latn","LTR"],["es","Spanish","Español","Latn","LTR"],["et","Estonian","Eesti","Latn","LTR"],
  ["eu","Basque","Euskara","Latn","LTR"],["fa","Persian","فارسی","Arab","RTL"],["fi","Finnish","Suomi","Latn","LTR"],
  ["fil","Filipino","Filipino","Latn","LTR"],["fj","Fijian","Vosa Vakaviti","Latn","LTR"],["fr","French","Français","Latn","LTR"],
  ["ga","Irish","Gaeilge","Latn","LTR"],["gd","Scottish Gaelic","Gàidhlig","Latn","LTR"],["gl","Galician","Galego","Latn","LTR"],
  ["gu","Gujarati","ગુજરાતી","Gujr","LTR"],["ha","Hausa","Hausa","Latn","LTR"],["he","Hebrew","עברית","Hebr","RTL"],
  ["hi","Hindi","हिन्दी","Deva","LTR"],["hr","Croatian","Hrvatski","Latn","LTR"],["ht","Haitian Creole","Kreyòl ayisyen","Latn","LTR"],
  ["hu","Hungarian","Magyar","Latn","LTR"],["hy","Armenian","Հայերեն","Armn","LTR"],["id","Indonesian","Bahasa Indonesia","Latn","LTR"],
  ["ig","Igbo","Asụsụ Igbo","Latn","LTR"],["is","Icelandic","Íslenska","Latn","LTR"],["it","Italian","Italiano","Latn","LTR"],
  ["ja","Japanese","日本語","Jpan","LTR"],["jv","Javanese","Basa Jawa","Latn","LTR"],["ka","Georgian","ქართული","Geor","LTR"],
  ["kk","Kazakh","Қазақша","Cyrl","LTR"],["km","Khmer","ខ្មែរ","Khmr","LTR"],["kn","Kannada","ಕನ್ನಡ","Knda","LTR"],
  ["ko","Korean","한국어","Kore","LTR"],["ku","Kurdish","Kurdî","Arab","RTL"],["ky","Kyrgyz","Кыргызча","Cyrl","LTR"],
  ["la","Latin","Latina","Latn","LTR"],["lb","Luxembourgish","Lëtzebuergesch","Latn","LTR"],["lo","Lao","ລາວ","Laoo","LTR"],
  ["lt","Lithuanian","Lietuvių","Latn","LTR"],["lv","Latvian","Latviešu","Latn","LTR"],["mg","Malagasy","Malagasy","Latn","LTR"],
  ["mi","Māori","Te Reo Māori","Latn","LTR"],["mk","Macedonian","Македонски","Cyrl","LTR"],["ml","Malayalam","മലയാളം","Mlym","LTR"],
  ["mn","Mongolian","Монгол","Cyrl","LTR"],["mr","Marathi","मराठी","Deva","LTR"],["ms","Malay","Bahasa Melayu","Latn","LTR"],
  ["mt","Maltese","Malti","Latn","LTR"],["my","Burmese","မြန်မာ","Mymr","LTR"],["ne","Nepali","नेपाली","Deva","LTR"],
  ["nl","Dutch","Nederlands","Latn","LTR"],["no","Norwegian","Norsk","Latn","LTR"],["ny","Chichewa","Chichewa","Latn","LTR"],
  ["om","Oromo","Afaan Oromoo","Latn","LTR"],["or","Odia","ଓଡ଼ିଆ","Orya","LTR"],["pa","Punjabi","ਪੰਜਾਬੀ","Guru","LTR"],
  ["pl","Polish","Polski","Latn","LTR"],["ps","Pashto","پښتو","Arab","RTL"],["pt","Portuguese","Português","Latn","LTR"],
  ["ro","Romanian","Română","Latn","LTR"],["ru","Russian","Русский","Cyrl","LTR"],["rw","Kinyarwanda","Ikinyarwanda","Latn","LTR"],
  ["si","Sinhala","සිංහල","Sinh","LTR"],["sk","Slovak","Slovenčina","Latn","LTR"],["sl","Slovenian","Slovenščina","Latn","LTR"],
  ["so","Somali","Soomaali","Latn","LTR"],["sq","Albanian","Shqip","Latn","LTR"],["sr","Serbian","Српски","Cyrl","LTR"],
  ["su","Sundanese","Basa Sunda","Latn","LTR"],["sv","Swedish","Svenska","Latn","LTR"],["sw","Swahili","Kiswahili","Latn","LTR"],
  ["ta","Tamil","தமிழ்","Taml","LTR"],["te","Telugu","తెలుగు","Telu","LTR"],["th","Thai","ไทย","Thai","LTR"],
  ["ti","Tigrinya","ትግርኛ","Ethi","LTR"],["tk","Turkmen","Türkmençe","Latn","LTR"],["tr","Turkish","Türkçe","Latn","LTR"],
  ["tt","Tatar","Татарча","Cyrl","LTR"],["ug","Uyghur","ئۇيغۇرچە","Arab","RTL"],["uk","Ukrainian","Українська","Cyrl","LTR"],
  ["ur","Urdu","اردو","Arab","RTL"],["uz","Uzbek","Oʻzbekcha","Latn","LTR"],["vi","Vietnamese","Tiếng Việt","Latn","LTR"],
  ["wo","Wolof","Wolof","Latn","LTR"],["xh","Xhosa","isiXhosa","Latn","LTR"],["yi","Yiddish","ייִדיש","Hebr","RTL"],
  ["yo","Yoruba","Èdè Yorùbá","Latn","LTR"],["zh-Hans","Chinese (Simplified)","简体中文","Hans","LTR"],
  ["zh-Hant","Chinese (Traditional)","繁體中文","Hant","LTR"],["zu","Zulu","isiZulu","Latn","LTR"],
];

export const languageRegistry: RegistryLanguage[] = rows.map(([tag, name, nativeName, script, direction]) => ({
  tag, name, nativeName, script, direction,
}));
