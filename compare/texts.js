// Every text on emkay.ai/compare/, by language, with its sources and prices.
// Keys are used as data-t="key" in index.html; a missing key falls back to
// English. Texts may hold a little HTML (<b>, <i>, links), [G2] for a source
// and {speaker} for a price. Whatever is said about somebody else needs a
// source. When the sources have been read again, change `checked` everywhere.

// The order here is the order of the numbers on the page.
const SOURCES = {
  G1: ["Google: Google Home & Nest Privacy Hub", "https://support.google.com/googlehome/answer/9415830"],
  G2: ["Google: Learn about Gemini for Home voice assistant", "https://support.google.com/googlehome/answer/16618650"],
  G3: ["Google Store (DK): Google Home Speaker and Google Home Premium", "https://store.google.com/dk/product/google_home_speaker?hl=da"],
  G4: ["Mobilsiden: the price of Google Home Speaker in Denmark", "https://mobilsiden.dk/nyheder/wearables-gadgets-hojtaler/google-lancerer-ny-smarthoejtaler-her-er-den-danske-pris/"],
  G5: ["The Irish Times: Google Home Speaker, €99", "https://www.irishtimes.com/technology/consumer-tech/review/2026/07/25/googles-chatty-new-home-speaker-with-its-ai-chatbot-built-in-for-99/"],
  G6: ["Google: Conversational Actions sunset", "https://developers.google.com/assistant/ca-sunset"],
  G7: ["Google: Matter devices with Google Home", "https://support.google.com/googlehome/answer/13127223"],
  A1: ["Amazon: Alexa, Echo Devices, and Your Privacy", "https://www.amazon.com/gp/help/customer/display.html?nodeId=GVP69FUJ48X9DK8V"],
  A2: ["Amazon: Alexa and Amazon Devices Acceptable Use Policy", "https://www.amazon.com/gp/help/customer/display.html?nodeId=TTFAPMmEqemeDWZaWf"],
  A3: ["Amazon: where Alexa+ is available, and its price", "https://www.aboutamazon.com/news/devices/alexa-plus-international-launch"],
  A4: ["Amazon: Create Your Amazon Developer Account", "https://developer.amazon.com/docs/alexa/ask-overviews/create-developer-account.html"],
  A5: ["Amazon: Build Your Skill", "https://developer.amazon.com/en-GB/docs/alexa/build/build-your-skill-overview.html"],
  A6: ["tink: Echo Show 8, list price", "https://www.tink.de/p/amazon-echo-show-8-2025"],
  P1: ["The Mac Observer: Apple's footnotes on Siri AI on HomeView", "https://www.macobserver.com/news/homeview-siri-ai-usage-limits/"],
  P2: ["MacRumors: Apple announces HomeView", "https://www.macrumors.com/2026/10/13/apple-announces-homeview-smart-home-hub/"],
  H1: ["Home Assistant: a fully local voice assistant", "https://www.home-assistant.io/voice_control/voice_remote_local_assistant/"],
  H2: ["Home Assistant: Assist", "https://www.home-assistant.io/docs/assist"],
  H3: ["Domadoo: Home Assistant Voice Preview Edition", "https://www.domadoo.fr/en/home-automation-box/7558-nabu-casa-local-voice-assistant-home-assistant-voice-preview-edition-0860011789727.html"],
  H4: ["SSD Nodes: what Home Assistant Link adds, and its price", "https://www.ssdnodes.com/learn/home-assistant-link-what-the-subscription-adds"],
};

// Found on the web in December 2026. A price found in another currency is
// converted (ECB, 21 December 2026: 1 € = 7.4757 DKK = 1.0707 USD) and rounded.
// A language with its own currency gets it here and in CURRENCY.
const CURRENCY = { da: "DKK" };
const PRICES = {
  speaker:  { EUR: 99, DKK: 899 },     // found: both
  premium:  { EUR: 11, DKK: 80 },      // a month; found: DKK
  alexa:    { EUR: 22.99, DKK: 172 },  // a month without Prime; found: EUR
  show:     { EUR: 200, DKK: 1495 },   // list price; found: 199.99 EUR
  homeview: { EUR: 280, DKK: 2090 },   // found: 299 USD, without tax
  voicepe:  { EUR: 59, DKK: 440 },     // found: EUR
  link:     { EUR: 7.5, DKK: 56 },     // a month; found: EUR
};

const TEXTS = {};

TEXTS.en = {
  _name: "English",
  title: "Emkay and the others – compared with Google, Alexa, Apple and Home Assistant",
  description: "What Emkay can do, and how it differs from Google, Alexa, Apple and Home Assistant – with a link to every source.",
  back: "← emkay.ai",
  sub: "AND THE OTHERS",
  badge: "Alpha – most of it works, and your testing helps",
  tag: "What Emkay can do, and how it differs from Google, Alexa, Apple and Home Assistant.",
  intro: "Emkay is still in alpha. Most of it works, some of it misbehaves, and something new arrives every week. Try it, and tell us what you think – testing and input are very welcome. 🙂 What we say about the others comes from their own pages and from the press, with a link to the source. Found a mistake? Tell us, and we'll fix it.",
  open: "Try Emkay",
  side_btn: "Side by side",
  cloud_h: "Your home is not a data centre",
  cloud_p1: "Emkay thinks on your own phone, tablet or computer – or in your own house, with Emkay Home. There is no Emkay data centre, and no account to make.",
  cloud_p2: "Speech is recognised on the device. The first time, while the models download, OpenVoiceOS' public servers help out. If you choose the browser's own speech recognition, the sound goes to Google or Apple. Say <i>“go offline”</i>, and nothing you say leaves the device.",
  cloud_p3: "Some answers have to be fetched: the weather, the radio, a look in Wikipedia. Emkay keeps a log of everything it contacts, and you can read it.",
  facts_h: "Answers you can check",
  facts_p1: "A language model guesses the next word. It can answer the same question differently each time, and it can make up something that sounds right. Google and Amazon say themselves that their assistants can get things wrong. [G1] [A2]",
  facts_p2: "Emkay calculates, looks things up or reads a text somebody wrote. The same data gives the same facts, and a mistake can be found and corrected at its source. <i>What happened?</i> shows how Emkay understood you.",
  facts_p3: "Emkay can still mishear or misunderstand you. And if you'd like a language model too, you can connect one in Emkay Home. It is off until you choose it.",
  home_h: "Your smart home, as it is",
  home_p1: "Use the hub you have: Home Assistant, Philips Hue, IKEA DIRIGERA, Shelly, Homey, Hubitat, openHAB, Zigbee2MQTT or LK IHC. No subscription.",
  home_p2: "Emkay Home runs on a computer you already have, on a Raspberry Pi or inside Home Assistant. Google can control Matter devices locally too, but needs a Google account. [G7]",
  skill_h: "Have an idea, and build it",
  skill_p1: "Open <a href=\"https://blocks.emkay.ai/\">Emkay Blocks</a> and put your skill together from blocks, or write it in <a href=\"https://dev.emkay.ai/code\">Emkay Code</a>. No developer account, no server: the skill runs on your own Emkay.",
  skill_p2: "Want to share it? Download it as a zip file and give it to whoever you like. They open it in Blocks, and can see and change everything in it. To share it with everybody, put it on GitHub.",
  skill_p3: "At Amazon a skill begins with a developer account. It is free, but you hand over your name, e-mail and contact details [A4], and the skill has to live on a server on the internet. [A5] Google closed its voice apps from others in 2023. [G6]",
  side_h: "Side by side",
  who: ["Emkay", "Google", "Alexa+", "Apple HomeView", "Home Assistant"],
  rows: [
    ["Where is what you say handled?", "On the device, or in your house", "At Google [G1]", "At Amazon [A1]", "On the device, or in Apple's private cloud [P1]", "At home – or in their cloud, if you choose it [H1]"],
    ["Does a language model make the answer?", "No, unless you choose it", "Yes [G1]", "Yes [A2]", "Yes [P1]", "No, unless you choose it [H2]"],
    ["Languages", "14, from Basque to Swedish", "Early access in a growing number [G2]", "Those of the 13 countries it is in so far [A3]", "English to start with; not sold in the EU [P1] [P2]", "Many; how well varies [H2]"],
    ["Subscription*", "None", "Optional, from about {premium} a month [G3]", "{alexa} a month, included with Prime [A3]", "Not needed; Siri AI has a daily limit [P1]", "Optional, {link} a month [H4]"],
    ["Device*", "The one you have", "Speaker, no screen: {speaker} [G5]", "Echo Show 8, with a screen: about {show} [A6]", "With a screen: about {homeview} [P2]", "Voice PE, no screen: about {voicepe} [H3]"],
    ["Make your own skill", "In the browser, without an account", "Voice apps closed in 2023 [G6]", "With a developer account [A4]", "Not found", "Your own sentences and automations [H2]"],
    ["Open source", "Yes", "No", "No", "No", "Yes"],
  ],
  price_note: "* Prices are approximate, as we found them on the web in December 2026. Prices in another currency are converted and rounded. They change often, and shops have offers, so check before you buy. HomeView is the price in the US without tax; Alexa+ is the price in the euro countries.",
  checked: "Last checked: 22 December 2026.",
  choose_h: "Which one is for you?",
  other_h: "Choose another, if …",
  other_l: "<li>you want to buy something finished that just works: choose Google or Amazon</li><li>you want to chat freely about anything: a language model is better at that</li><li>you mostly want to run a big smart home: choose Home Assistant – and give it a face with Emkay</li>",
  us_h: "Choose Emkay, if …",
  us_l: "<li>what is said at home should stay at home</li><li>you want to see where the answers come from</li><li>you have an old phone or tablet that could get a new life</li><li>you or your children want to learn, play and make your own skills</li>",
  src_h: "Sources",
  src_lead: "The numbers above lead here. We don't have the others' devices ourselves: this is what we read, not what we tested.",
  com_line: "Is something wrong, or missing? Tell us in <a href=\"https://github.com/orgs/emkay-voice/discussions\">Emkay's discussions</a> on GitHub – reading needs no account.",
  f_source: "Emkay on GitHub",
  f_note: "Google, Gemini, Amazon, Alexa, Echo, Apple, Siri, HomeView and Home Assistant are names that belong to their owners. Emkay is not connected with them.",
};

TEXTS.da = {
  _name: "Dansk",
  title: "Emkay og de andre – sammenlignet med Google, Alexa, Apple og Home Assistant",
  description: "Hvad Emkay kan, og hvordan den adskiller sig fra Google, Alexa, Apple og Home Assistant – med link til alle kilder.",
  back: "← emkay.ai",
  sub: "OG DE ANDRE",
  badge: "Alpha – det meste virker, og din test hjælper",
  tag: "Hvad Emkay kan, og hvordan den adskiller sig fra Google, Alexa, Apple og Home Assistant.",
  intro: "Emkay er stadig i alpha. Det meste virker, noget driller, og der kommer nyt hver uge. Prøv den, og fortæl os, hvad du synes – test og input er meget velkomne. 🙂 Det, vi skriver om de andre, kommer fra deres egne sider og fra pressen, med link til kilden. Finder du en fejl, så sig til, så retter vi den.",
  open: "Prøv Emkay",
  side_btn: "Side om side",
  cloud_h: "Dit hjem er ikke et datacenter",
  cloud_p1: "Emkay tænker på din egen telefon, tablet eller computer – eller i dit eget hus med Emkay Home. Der er intet Emkay-datacenter, og du skal ikke oprette en konto.",
  cloud_p2: "Tale bliver genkendt på enheden. Første gang, mens modellerne hentes, hjælper OpenVoiceOS' offentlige servere. Vælger du browserens egen talegenkendelse, går lyden til Google eller Apple. Sig <i>“gå offline”</i>, og intet af det, du siger, forlader enheden.",
  cloud_p3: "Nogle svar skal hentes: vejret, radioen, et opslag i Wikipedia. Emkay fører log over alt, den kontakter, og du kan læse den.",
  facts_h: "Svar, du kan kontrollere",
  facts_p1: "En sprogmodel gætter det næste ord. Den kan svare forskelligt på det samme spørgsmål, og den kan finde på noget, der lyder rigtigt. Google og Amazon skriver selv, at deres assistenter kan tage fejl. [G1] [A2]",
  facts_p2: "Emkay regner, slår op eller læser en tekst, som nogen har skrevet. De samme data giver de samme fakta, og en fejl kan findes og rettes ved kilden. <i>Hvad skete der?</i> viser, hvordan Emkay forstod dig.",
  facts_p3: "Emkay kan stadig høre forkert eller misforstå dig. Og vil du gerne have en sprogmodel med, kan du koble en til i Emkay Home. Den er slået fra, til du vælger den.",
  home_h: "Dit smarte hjem, som det er",
  home_p1: "Brug den hub, du har: Home Assistant, Philips Hue, IKEA DIRIGERA, Shelly, Homey, Hubitat, openHAB, Zigbee2MQTT eller LK IHC. Intet abonnement.",
  home_p2: "Emkay Home kører på en computer, du har i forvejen, på en Raspberry Pi eller inde i Home Assistant. Google kan også styre Matter-enheder lokalt, men kræver en Google-konto. [G7]",
  skill_h: "Få en idé, og byg den",
  skill_p1: "Åbn <a href=\"https://blocks.emkay.ai/\">Emkay Blocks</a>, og sæt din skill sammen af klodser, eller skriv den i <a href=\"https://dev.emkay.ai/code\">Emkay Code</a>. Ingen udviklerkonto og ingen server: din skill kører på din egen Emkay.",
  skill_p2: "Vil du dele den? Hent den som en zip-fil, og giv den til hvem du vil. De åbner den i Blocks og kan se og ændre alt i den. Vil du dele den med alle, kan du lægge den på GitHub.",
  skill_p3: "Hos Amazon begynder en skill med en udviklerkonto. Den er gratis, men du afleverer navn, e-mail og kontaktoplysninger [A4], og din skill skal ligge på en server på nettet. [A5] Google lukkede for andres stemme-apps i 2023. [G6]",
  side_h: "Side om side",
  rows: [
    ["Hvor bliver det, du siger, behandlet?", "På enheden eller i dit hus", "Hos Google [G1]", "Hos Amazon [A1]", "På enheden eller i Apples private sky [P1]", "I hjemmet – eller i deres sky, hvis du vælger det [H1]"],
    ["Laver en sprogmodel svaret?", "Nej, medmindre du vælger det", "Ja [G1]", "Ja [A2]", "Ja [P1]", "Nej, medmindre du vælger det [H2]"],
    ["Taler den dansk?", "Ja, og 13 andre sprog", "Ja, i tidlig adgang [G2]", "Danmark er ikke på Amazons liste over lande [A3]", "Engelsk til at begynde med; sælges ikke i EU [P1] [P2]", "Ja; hvor godt afhænger af opsætningen [H2]"],
    ["Abonnement*", "Intet", "Valgfrit, fra {premium} om måneden [G3]", "Ca. {alexa} om måneden, gratis med Prime [A3]", "Ikke nødvendigt; Siri AI har en daglig grænse [P1]", "Valgfrit, ca. {link} om måneden [H4]"],
    ["Enhed*", "Den, du har", "Højttaler uden skærm: {speaker} [G4]", "Echo Show 8 med skærm: ca. {show} [A6]", "Med skærm: ca. {homeview} [P2]", "Voice PE uden skærm: ca. {voicepe} [H3]"],
    ["Lav din egen skill", "I browseren, uden konto", "Stemme-apps lukkede i 2023 [G6]", "Med en udviklerkonto [A4]", "Ikke fundet", "Egne sætninger og automationer [H2]"],
    ["Åben kildekode", "Ja", "Nej", "Nej", "Nej", "Ja"],
  ],
  price_note: "* Priserne er cirkapriser, som vi fandt dem på nettet i december 2026. Priser i anden valuta er regnet om og afrundet. De skifter ofte, og butikkerne har tilbud, så tjek prisen, før du køber. HomeView er prisen i USA uden moms; Alexa+ er prisen i eurolandene.",
  checked: "Sidst tjekket: 22. december 2026.",
  choose_h: "Hvilken passer til dig?",
  other_h: "Vælg en anden, hvis …",
  other_l: "<li>du vil købe noget færdigt, der bare virker: vælg Google eller Amazon</li><li>du vil snakke frit om hvad som helst: det er en sprogmodel bedre til</li><li>du mest vil styre et stort smart hjem: vælg Home Assistant – og giv den et ansigt med Emkay</li>",
  us_h: "Vælg Emkay, hvis …",
  us_l: "<li>det, der bliver sagt derhjemme, skal blive derhjemme</li><li>du vil kunne se, hvor svarene kommer fra</li><li>du har en gammel telefon eller tablet, der kan få et nyt liv</li><li>du eller dine børn vil lære, spille og lave jeres egne skills</li>",
  src_h: "Kilder",
  src_lead: "Tallene ovenfor fører hertil. Vi har ikke selv de andres enheder: det her er, hvad vi har læst, ikke hvad vi har prøvet.",
  com_line: "Er noget forkert, eller mangler der noget? Sig til i <a href=\"https://github.com/orgs/emkay-voice/discussions\">Emkays diskussioner</a> på GitHub – det kræver ingen konto at læse med.",
  f_source: "Emkay på GitHub",
  f_note: "Google, Gemini, Amazon, Alexa, Echo, Apple, Siri, HomeView og Home Assistant er navne, der tilhører deres ejere. Emkay har ingen forbindelse til dem.",
};
