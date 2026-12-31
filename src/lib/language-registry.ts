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
  ["yo","Yoruba","Èdè Yorùbá","Latn","LTR"],  ["ak","Akan","Akan","Latn","LTR"],["as","Assamese","অসমীয়া","Beng","LTR"],["av","Avaric","Магӏарул мацӏ","Cyrl","LTR"],
  ["ay","Aymara","Aymar aru","Latn","LTR"],["ba","Bashkir","Башҡортса","Cyrl","LTR"],["br","Breton","Brezhoneg","Latn","LTR"],
  ["ch","Chamorro","Finu' Chamoru","Latn","LTR"],["ce","Chechen","Нохчийн мотт","Cyrl","LTR"],["cu","Church Slavic","Ѩзыкъ словѣньскъ","Cyrl","LTR"],
  ["cv","Chuvash","Чӑвашла","Cyrl","LTR"],["kw","Cornish","Kernewek","Latn","LTR"],["ff","Fula","Fulfulde","Latn","LTR"],
  ["fo","Faroese","Føroyskt","Latn","LTR"],["fy","Western Frisian","Frysk","Latn","LTR"],["fur","Friulian","Furlan","Latn","LTR"],
  ["lg","Ganda","Luganda","Latn","LTR"],["gn","Guarani","Avañe'ẽ","Latn","LTR"],["gv","Manx","Gaelg","Latn","LTR"],
  ["iu","Inuktitut","ᐃᓄᒃᑎᑐᑦ","Cans","LTR"],["kl","Kalaallisut","Kalaallisut","Latn","LTR"],["ks","Kashmiri","کٲشُر","Arab","RTL"],
  ["ki","Kikuyu","Gĩkũyũ","Latn","LTR"],["kg","Kongo","Kikongo","Latn","LTR"],["ln","Lingala","Lingála","Latn","LTR"],
  ["lu","Luba-Katanga","Tshiluba","Latn","LTR"],["na","Nauru","Dorerin Naoero","Latn","LTR"],["ng","Ndonga","Owambo","Latn","LTR"],
  ["nd","Northern Ndebele","isiNdebele","Latn","LTR"],["nr","Southern Ndebele","isiNdebele","Latn","LTR"],["oc","Occitan","Occitan","Latn","LTR"],
  ["os","Ossetian","Ирон æвзаг","Cyrl","LTR"],["qu","Quechua","Runa Simi","Latn","LTR"],["rm","Romansh","Rumantsch","Latn","LTR"],
  ["rn","Rundi","Ikirundi","Latn","LTR"],["sc","Sardinian","Sardu","Latn","LTR"],["se","Northern Sami","Davvisámegiella","Latn","LTR"],
  ["sg","Sango","Yângâ tî sängö","Latn","LTR"],["sn","Shona","chiShona","Latn","LTR"],["ss","Swati","siSwati","Latn","LTR"],
  ["st","Southern Sotho","Sesotho","Latn","LTR"],["tn","Tswana","Setswana","Latn","LTR"],["ts","Tsonga","itsonga","Latn","LTR"],
  ["tw","Twi","Twi","Latn","LTR"],["ve","Venda","Tshivenḓa","Latn","LTR"],["wa","Walloon","Walon","Latn","LTR"],
  ["za","Zhuang","Vahcuengh","Latn","LTR"],["dz","Dzongkha","རྫོང་ཁ","Tibt","LTR"],["ee","Ewe","Eʋegbe","Latn","LTR"],
  ["ik","Inupiaq","Iñupiaq","Latn","LTR"],["kj","Kuanyama","Kuanyama","Latn","LTR"],["mh","Marshallese","Kajin M̧ajeļ","Latn","LTR"],
  ["nv","Navajo","Diné bizaad","Latn","LTR"],["oj","Ojibwa","ᐊᓂᔑᓈᐯᒧᐎᓐ","Cans","LTR"],["pi","Pali","पालि","Deva","LTR"],
  ["ty","Tahitian","Reo Tahiti","Latn","LTR"],["to","Tongan","Lea faka-Tonga","Latn","LTR"],["tyv","Tuvan","Тыва дыл","Cyrl","LTR"],
["zh-Hans","Chinese (Simplified)","简体中文","Hans","LTR"],
  ["zh-Hant","Chinese (Traditional)","繁體中文","Hant","LTR"],["zu","Zulu","isiZulu","Latn","LTR"],
];

export const languageRegistry: RegistryLanguage[] = rows.map(([tag, name, nativeName, script, direction]) => ({
  tag, name, nativeName, script, direction,
}));
